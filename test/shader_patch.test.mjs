import test from "node:test";
import assert from "node:assert/strict";

import { patchShaderSource } from "../natives/shader_patch.js";

const VERTEX_150 = `#version 150
in vec3 aPosition;
in vec3 aColor;
out vec3 vColor;

void main() {
    vColor = aColor;
    gl_Position = vec4(aPosition, 1.0);
}
`;

const FRAGMENT_150 = `#version 150
in vec3 vColor;
out vec4 fragColor;

void main() {
    fragColor = vec4(vColor, 1.0);
}
`;

function header(source) {
  return source.split("\n").slice(0, 6).join("\n");
}

test("rewrites a desktop vertex shader to GLSL ES 300", () => {
  const { source, notes } = patchShaderSource(VERTEX_150, "vertex");

  assert.match(source, /^#version 300 es$/m);
  assert.doesNotMatch(source, /#version 150/);
  assert.match(source, /precision highp float;/);
  assert.match(source, /precision highp int;/);
  assert.ok(notes.some((note) => note.includes("300 es")));

  // #version must stay the first non-empty line.
  assert.equal(source.split("\n")[0], "#version 300 es");
});

test("keeps fragment outputs that are already declared", () => {
  const { source } = patchShaderSource(FRAGMENT_150, "fragment");

  assert.match(source, /^#version 300 es$/m);
  assert.match(source, /out vec4 fragColor;/);
  assert.doesNotMatch(source, /gl_FragColor/);
  assert.match(source, /precision highp float;/);
});

test("converts legacy attribute/varying/gl_FragColor spellings", () => {
  const legacy = `#version 150
attribute vec3 position;
varying vec2 uv;
void main() {
    gl_Position = vec4(position, 1.0);
}
`;
  const fragment = `#version 150
varying vec2 uv;
void main() {
    gl_FragColor = texture2D(sampler, uv);
}
`;

  const vs = patchShaderSource(legacy, "vertex").source;
  assert.match(vs, /\bin vec3 position;/);
  assert.match(vs, /\bout vec2 uv;/);
  assert.doesNotMatch(vs, /\battribute\b/);
  assert.doesNotMatch(vs, /\bvarying\b/);

  const fs = patchShaderSource(fragment, "fragment").source;
  assert.match(fs, /\bin vec2 uv;/);
  assert.match(fs, /\bout vec4 mc_FragColor;/);
  assert.match(fs, /mc_FragColor = texture\(sampler, uv\);/);
  assert.doesNotMatch(fs, /\bgl_FragColor\b/);
  assert.doesNotMatch(fs, /\btexture2D\b/);
});

test("does not duplicate an existing precision statement", () => {
  const source = `#version 150
precision mediump float;
in vec2 uv;
out vec4 colour;
void main() {
    colour = vec4(uv, 0.0, 1.0);
}
`;
  const patched = patchShaderSource(source, "fragment").source;
  const matches = patched.match(/precision\s+(highp|mediump|lowp)\s+float/g) ?? [];
  assert.equal(matches.length, 1);
  assert.match(patched, /precision mediump float;/);
});

test("inserts precision after #extension directives, not between them", () => {
  const source = `#version 150
#extension GL_EXT_texture_filter_anisotropic : enable
out vec4 colour;
void main() {
    colour = vec4(1.0);
}
`;
  const patched = patchShaderSource(source, "fragment").source;
  const lines = patched.split("\n");

  const versionIndex = lines.indexOf("#version 300 es");
  const extensionIndex = lines.findIndex((line) => line.startsWith("#extension"));
  const precisionIndex = lines.findIndex((line) => line.startsWith("precision highp float"));

  assert.ok(versionIndex >= 0, "version line");
  assert.ok(extensionIndex > versionIndex, "extension line");
  assert.ok(precisionIndex > extensionIndex, "precision must follow #extension");
});

test("drops desktop-only #extension directives", () => {
  const source = `#version 150
#extension GL_ARB_shading_language_420pack : enable
out vec4 colour;
void main() {
    colour = vec4(1.0);
}
`;
  const { source: patched, notes } = patchShaderSource(source, "fragment");
  assert.doesNotMatch(patched, /GL_ARB_shading_language_420pack/);
  assert.ok(notes.some((note) => note.includes("desktop-only")));
});

test("removes noperspective, which GLSL ES 3.00 lacks", () => {
  const source = `#version 150
noperspective in vec2 uv;
out vec4 colour;
void main() {
    colour = vec4(uv, 0.0, 1.0);
}
`;
  const patched = patchShaderSource(source, "fragment").source;
  assert.doesNotMatch(patched, /noperspective/);
});

test("leaves an existing ES 3 shader on 300 es", () => {
  const source = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 colour;
void main() {
    colour = texture(sampler2D(uv, 0), uv);
}
`;
  const { source: patched } = patchShaderSource(source, "fragment");
  assert.match(patched, /^#version 300 es$/m);
  assert.doesNotMatch(patched, /#version 300 es\s*\n\s*#version/);
});

test("prepends a version when the source has none", () => {
  const source = `void main() {
    gl_FragColor = vec4(1.0);
}
`;
  const { source: patched } = patchShaderSource(source, "fragment");
  assert.equal(patched.split("\n")[0], "#version 300 es");
  assert.match(patched, /out vec4 mc_FragColor;/);
});

test("renames the longest texture functions first", () => {
  const source = `#version 150
out vec4 colour;
void main() {
    colour = texture2DProj(a, b) + texture2DLod(c, d) + textureCube(e, f);
}
`;
  const patched = patchShaderSource(source, "fragment").source;
  assert.match(patched, /textureProj\(a, b\)/);
  assert.match(patched, /textureLod\(c, d\)/);
  assert.match(patched, /texture\(e, f\)/);
  assert.doesNotMatch(patched, /texture2D(Proj|Lod)?\(/);
});

test("handles null and empty sources without throwing", () => {
  assert.equal(patchShaderSource(null).source, "");
  assert.equal(patchShaderSource("").source, "");
  assert.equal(patchShaderSource("   \n\t").source, "");
});
