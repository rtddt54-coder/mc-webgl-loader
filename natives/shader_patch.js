/**
 * Desktop GLSL -> GLSL ES 3.00 rewriter for Minecraft 1.20.1.
 *
 * Minecraft 1.20.1 asks LWJGL for "#version 150" (desktop GL 3.2 core). WebGL2
 * consumes GLSL ES 3.00, which is close to GLSL 1.50 but not identical:
 *
 *   - the version directive must say "#version 300 es";
 *   - fragment shaders need a default float precision;
 *   - "varying" is gone (use in/out), "attribute" is gone (use in);
 *   - texture2D()/textureCube()/... are replaced by texture();
 *   - gl_FragColor is gone (declare an out variable);
 *   - "noperspective" is not available;
 *   - desktop-only #extension lines must be dropped.
 *
 * This is a source-to-source rewriter, not a GL 3.2 -> GLES 3.0 semantic
 * emulator. It deliberately leaves layout(), uniform blocks, integer samplers,
 * gl_FragDepth, derivatives, etc. alone because ES 3.00 supports them.
 */

const VERSION_RE =
  /^[ \t]*#version[ \t]+(\d+)(?:[ \t]+(es|core|compatibility))?[ \t]*$/m;

const PRECISION_RE =
  /\bprecision[ \t]+(?:highp|mediump|lowp)[ \t]+float\b/;

/**
 * Insert header lines after #version and after any leading #extension lines.
 * GLSL ES requires #extension directives to precede non-preprocessor tokens,
 * so precision declarations may not be inserted between #version and
 * #extension.
 */
function insertHeader(src, lines) {
  if (lines.length === 0) return src;

  const all = src.split("\n");
  let versionIndex = all.findIndex((line) => /^[ \t]*#version\b/.test(line));

  if (versionIndex < 0) {
    return ["#version 300 es", ...lines, ...all].join("\n");
  }

  let insertAt = versionIndex + 1;
  for (let i = versionIndex + 1; i < all.length; i++) {
    const line = all[i];
    if (/^[ \t]*#extension\b/.test(line)) {
      insertAt = i + 1;
      continue;
    }
    if (
      /^[ \t]*$/.test(line) ||
      /^[ \t]*\/\//.test(line) ||
      /^[ \t]*#(?:pragma|line)\b/.test(line)
    ) {
      continue;
    }
    break;
  }

  all.splice(insertAt, 0, ...lines);
  return all.join("\n");
}

/**
 * @param {string} source Original shader source.
 * @param {"vertex"|"fragment"|"unknown"} [stage]
 * @returns {{source: string, notes: string[]}}
 */
export function patchShaderSource(source, stage = "unknown") {
  const notes = [];

  if (source == null) return { source: "", notes: ["null source"] };

  let src = String(source).replace(/^\uFEFF/, "");
  if (src.trim() === "") return { source: "", notes: ["empty source"] };

  const match = VERSION_RE.exec(src);
  const version = match ? Number(match[1]) : 110;
  const profile = match ? match[2] : undefined;

  // Already an ES 3 shader. Only make sure a fragment shader has a precision.
  if (version >= 300 && profile === "es") {
    if (!PRECISION_RE.test(src)) {
      src = insertHeader(src, [
        "precision highp float;",
        "precision highp int;",
      ]);
      notes.push("added precision to ES 3 source");
    }
    return { source: src, notes };
  }

  if (match) {
    src = src.replace(
      VERSION_RE,
      "#version 300 es"
    );
    notes.push(`#version ${version}${profile ? ` ${profile}` : ""} -> 300 es`);
  } else {
    src = `#version 300 es\n${src}`;
    notes.push("missing #version; prepended 300 es");
  }

  const needsPrecision = !PRECISION_RE.test(src);
  const needsFragColor = stage !== "vertex" && /\bgl_FragColor\b/.test(src);

  const header = [];
  if (needsPrecision) {
    header.push(
      "precision highp float;",
      "precision highp int;",
      "precision highp isampler2D;",
      "precision highp usampler2D;",
      "precision highp sampler2DShadow;"
    );
    notes.push("injected highp precision declarations");
  }
  if (needsFragColor) {
    header.push("out vec4 mc_FragColor;");
    notes.push("gl_FragColor -> out vec4 mc_FragColor");
  }
  if (header.length > 0) src = insertHeader(src, header);

  if (/\bnoperspective\b/.test(src)) {
    src = src.replace(/\bnoperspective[ \t]+/g, "");
    notes.push("removed noperspective");
  }

  if (needsFragColor) {
    src = src.replace(/\bgl_FragColor\b/g, "mc_FragColor");
  }

  const beforeAttribute = src;
  src = src.replace(/\battribute\b/g, "in");
  if (src !== beforeAttribute) notes.push("attribute -> in");

  if (/\bvarying\b/.test(src)) {
    const replacement = stage === "fragment" ? "in" : "out";
    src = src.replace(/\bvarying\b/g, replacement);
    notes.push(`varying -> ${replacement}`);
  }

  // GLSL ES 3.00 folded the deprecated texture lookup spellings into texture().
  // Longest names first so texture2DProj is not partially rewritten.
  const textureRenames = [
    [/\btexture2DProj[ \t]*\(/g, "textureProj("],
    [/\btexture2DLod[ \t]*\(/g, "textureLod("],
    [/\btexture2DGrad[ \t]*\(/g, "textureGrad("],
    [/\btexture2D[ \t]*\(/g, "texture("],
    [/\btexture3DProj[ \t]*\(/g, "textureProj("],
    [/\btexture3DLod[ \t]*\(/g, "textureLod("],
    [/\btexture3DGrad[ \t]*\(/g, "textureGrad("],
    [/\btexture3D[ \t]*\(/g, "texture("],
    [/\btextureCubeLod[ \t]*\(/g, "textureLod("],
    [/\btextureCubeGrad[ \t]*\(/g, "textureGrad("],
    [/\btextureCube[ \t]*\(/g, "texture("],
    [/\bshadow2DProj[ \t]*\(/g, "textureProj("],
    [/\bshadow2DLod[ \t]*\(/g, "textureLod("],
    [/\bshadow2D[ \t]*\(/g, "texture("],
  ];

  for (const [pattern, replacement] of textureRenames) {
    const before = src;
    src = src.replace(pattern, replacement);
    if (src !== before) notes.push(`${pattern.source} -> ${replacement}`);
  }

  // Desktop-only extensions. GL_EXT_* is intentionally kept: WebGL2 may
  // implement some ES extensions, and dropping their #extension line could
  // change behaviour.
  const beforeExtension = src;
  src = src.replace(
    /^[ \t]*#extension[ \t]+GL_(?:ARB|NV|AMD|INTEL|MESA)_[^\n]*$/gm,
    ""
  );
  if (src !== beforeExtension) {
    notes.push("dropped desktop-only #extension directive(s)");
  }

  if (/\bgl_FragData[ \t]*\[/.test(src)) {
    notes.push(
      "WARNING: gl_FragData is not supported in GLSL ES 3.00; use explicit out variables"
    );
  }

  return { source: src, notes };
}

export default patchShaderSource;
