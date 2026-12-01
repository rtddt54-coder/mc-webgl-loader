/**
 * CheerpJ 5.0 native library: OpenGL 1.x-3.x subset -> WebGL2.
 *
 * Loaded either by:
 *     System.loadLibrary("lwjgl_opengl");   // -> /app/natives/lwjgl_opengl.js
 * or, as demo.html does, by passing the default export to
 *     cheerpjInit({ natives: { ...module.default } });
 *
 * The Java side is the direct-native facade described in README.md, not stock
 * LWJGL 3.3.1. Stock LWJGL resolves GL entry points as C function pointers and
 * calls them through org.lwjgl.system.JNI; that cannot be satisfied by a
 * CheerpJ JavaScript native library.
 *
 * Array arguments arrive as typed arrays (CheerpJ passes Java arrays by
 * reference). The facade should therefore expose float[]/int[]/byte[]/String
 * parameters instead of raw `long` addresses.
 */

import { patchShaderSource } from "./shader_patch.js";

const GL = {
  DEPTH_BUFFER_BIT: 0x00000100,
  STENCIL_BUFFER_BIT: 0x00000400,
  COLOR_BUFFER_BIT: 0x00004000,
  TRIANGLES: 0x0004,
  TRIANGLE_STRIP: 0x0005,
  TRIANGLE_FAN: 0x0006,
  LINES: 0x0001,
  LINE_STRIP: 0x0003,
  POINTS: 0x0000,
  ARRAY_BUFFER: 0x8892,
  ELEMENT_ARRAY_BUFFER: 0x8893,
  STATIC_DRAW: 0x88E4,
  DYNAMIC_DRAW: 0x88E8,
  STREAM_DRAW: 0x88E0,
  FLOAT: 0x1406,
  UNSIGNED_BYTE: 0x1401,
  UNSIGNED_SHORT: 0x1403,
  UNSIGNED_INT: 0x1405,
  TEXTURE_2D: 0x0DE1,
  TEXTURE0: 0x84C0,
  RGBA: 0x1908,
  RGBA8: 0x8058,
  RGB: 0x1907,
  RED: 0x1903,
  DEPTH_COMPONENT24: 0x81A6,
  FRAMEBUFFER: 0x8D40,
  RENDERBUFFER: 0x8D41,
  COLOR_ATTACHMENT0: 0x8CE0,
  DEPTH_ATTACHMENT: 0x8D00,
  FRAMEBUFFER_COMPLETE: 0x8CD5,
  VERTEX_SHADER: 0x8B31,
  FRAGMENT_SHADER: 0x8B30,
  COMPILE_STATUS: 0x8B81,
  LINK_STATUS: 0x8B82,
  INFO_LOG_LENGTH: 0x8B84,
  ACTIVE_UNIFORMS: 0x8B86,
  ACTIVE_ATTRIBUTES: 0x8B89,
  LEQUAL: 0x0203,
  BACK: 0x0405,
  CCW: 0x0901,
  CULL_FACE: 0x0B44,
  DEPTH_TEST: 0x0B71,
  BLEND: 0x0BE2,
  SRC_ALPHA: 0x0302,
  ONE_MINUS_SRC_ALPHA: 0x0303,
  EXTENSIONS: 0x1F03,
  VENDOR: 0x1F00,
  RENDERER: 0x1F01,
  VERSION: 0x1F02,
  SHADING_LANGUAGE_VERSION: 0x8B8C,
  NO_ERROR: 0,
};

const state = (globalThis.__mcglState ??= {});

const shaderStage = new Map();
const patchedSources = new Map();

// The Java facade stores GL names in int, the same way desktop GL does. WebGL
// returns opaque objects for shaders, programs and uniform locations, so keep
// the objects here and hand Java small integer handles instead.
const shaderObjects = new Map();
const programObjects = new Map();
const uniformObjects = new Map();
let nextShaderHandle = 1;
let nextProgramHandle = 1;
let nextUniformHandle = 1;

function shaderOf(handle) {
  return shaderObjects.get(handle) ?? handle;
}

function programOf(handle) {
  return programObjects.get(handle) ?? handle;
}

function uniformOf(handle) {
  // Desktop GL returns -1 for a missing uniform; WebGL ignores null.
  if (Number(handle) === -1) return null;
  return uniformObjects.get(handle) ?? handle;
}

function g() {
  const gl = state.gl ?? globalThis.__mcgl;
  if (!gl) {
    throw new Error(
      "[opengl] no current WebGL2 context; call glfwMakeContextCurrent first"
    );
  }
  return gl;
}

function i32(value) {
  if (value == null) return value;
  return value instanceof Int32Array ? value : Int32Array.from(value);
}

function f32(value) {
  if (value == null) return value;
  return value instanceof Float32Array ? value : Float32Array.from(value);
}

function u8(value) {
  if (value == null) return null;
  if (value instanceof Uint8Array) return value;
  if (value instanceof Int8Array) {
    return new Uint8Array(value.buffer, value.byteOffset, value.byteLength);
  }
  return Uint8Array.from(value);
}

function num(value) {
  return typeof value === "number" ? value : Number(value);
}

function warnUnsupported(name) {
  if (!state.unsupportedWarned) state.unsupportedWarned = new Set();
  if (!state.unsupportedWarned.has(name)) {
    state.unsupportedWarned.add(name);
    console.warn(`[opengl] ${name} is not available in WebGL2 (ignored)`);
  }
}

/* ------------------------------ state ------------------------------ */

function glClear(lib, mask) {
  void lib;
  g().clear(mask >>> 0);
}

function glClearColor(lib, r, f, b, a) {
  void lib;
  g().clearColor(r, f, b, a);
}

function glClearDepth(lib, depth) {
  void lib;
  g().clearDepth(depth);
}

function glClearStencil(lib, stencil) {
  void lib;
  g().clearStencil(stencil);
}

function glViewport(lib, x, y, width, height) {
  void lib;
  g().viewport(x, y, width, height);
}

function glScissor(lib, x, y, width, height) {
  void lib;
  g().scissor(x, y, width, height);
}

function glEnable(lib, cap) {
  void lib;
  g().enable(cap);
}

function glDisable(lib, cap) {
  void lib;
  g().disable(cap);
}

function glIsEnabled(lib, cap) {
  void lib;
  return g().isEnabled(cap);
}

function glBlendFunc(lib, sfactor, dfactor) {
  void lib;
  g().blendFunc(sfactor, dfactor);
}

function glBlendFuncSeparate(lib, srcRGB, dstRGB, srcAlpha, dstAlpha) {
  void lib;
  g().blendFuncSeparate(srcRGB, dstRGB, srcAlpha, dstAlpha);
}

function glBlendEquation(lib, mode) {
  void lib;
  g().blendEquation(mode);
}

function glBlendEquationSeparate(lib, modeRGB, modeAlpha) {
  void lib;
  g().blendEquationSeparate(modeRGB, modeAlpha);
}

function glBlendColor(lib, r, f, b, a) {
  void lib;
  g().blendColor(r, f, b, a);
}

function glDepthFunc(lib, func) {
  void lib;
  g().depthFunc(func);
}

function glDepthMask(lib, flag) {
  void lib;
  g().depthMask(Boolean(flag));
}

function glDepthRange(lib, near, far) {
  void lib;
  g().depthRange(near, far);
}

function glCullFace(lib, mode) {
  void lib;
  g().cullFace(mode);
}

function glFrontFace(lib, mode) {
  void lib;
  g().frontFace(mode);
}

function glColorMask(lib, r, gr, b, a) {
  void lib;
  g().colorMask(Boolean(r), Boolean(gr), Boolean(b), Boolean(a));
}

function glStencilFunc(lib, func, ref, mask) {
  void lib;
  g().stencilFunc(func, ref, mask);
}

function glStencilOp(lib, sfail, dpfail, dppass) {
  void lib;
  g().stencilOp(sfail, dpfail, dppass);
}

function glStencilMask(lib, mask) {
  void lib;
  g().stencilMask(mask);
}

function glPolygonOffset(lib, factor, units) {
  void lib;
  g().polygonOffset(factor, units);
}

function glLineWidth(lib, width) {
  void lib;
  // WebGL2 only guarantees 1.0; values > 1 generate INVALID_VALUE on many
  // implementations. Clamp instead of failing the frame.
  g().lineWidth(Math.min(1, Math.max(0.5, Number(width))));
}

function glPointSize(lib, size) {
  void lib;
  void size;
  warnUnsupported("glPointSize");
}

function glPolygonMode(lib, face, mode) {
  void lib;
  void face;
  void mode;
  warnUnsupported("glPolygonMode");
}

function glPixelStorei(lib, pname, param) {
  void lib;
  g().pixelStorei(pname, param);
}

function glHint(lib, target, mode) {
  void lib;
  g().hint(target, mode);
}

function glGetError(lib) {
  void lib;
  return g().getError();
}

function glGetString(lib, name) {
  void lib;
  const value = g().getParameter(name);
  if (Array.isArray(value)) return value.join(" ");
  return value == null ? "" : String(value);
}

function glGetStringi(lib, name, index) {
  void lib;
  const value = g().getParameter(name);
  if (!Array.isArray(value)) return "";
  return value[index] ?? "";
}

function glGetIntegerv(lib, pname, out) {
  void lib;
  const value = g().getParameter(pname);
  if (Array.isArray(value)) {
    const target = i32(out);
    for (let i = 0; i < target.length && i < value.length; i++) {
      target[i] = value[i];
    }
    if (out !== target) for (let i = 0; i < target.length; i++) out[i] = target[i];
  } else {
    out[0] = value;
  }
}

function glGetFloatv(lib, pname, out) {
  void lib;
  const value = g().getParameter(pname);
  if (Array.isArray(value)) {
    for (let i = 0; i < out.length && i < value.length; i++) out[i] = value[i];
  } else {
    out[0] = value;
  }
}

function glGetBooleanv(lib, pname, out) {
  void lib;
  const value = g().getParameter(pname);
  if (Array.isArray(value)) {
    for (let i = 0; i < out.length && i < value.length; i++) out[i] = value[i] ? 1 : 0;
  } else {
    out[0] = value ? 1 : 0;
  }
}

/* ------------------------------ buffers ---------------------------- */

function glGenBuffers(lib, count, out) {
  void lib;
  const gl = g();
  genObjects(bufferObjects, () => gl.createBuffer(), count, out, () => nextBufferHandle++);
}

function glDeleteBuffers(lib, count, buffers) {
  void lib;
  const gl = g();
  deleteObjects(bufferObjects, (buffer) => gl.deleteBuffer(buffer), count, buffers);
}

function glBindBuffer(lib, target, buffer) {
  void lib;
  g().bindBuffer(target, bufferOf(buffer));
}

function glBufferData(lib, target, a, b, c) {
  void lib;
  const gl = g();

  // Accept both common facades:
  //   glBufferData(target, float[] data, usage)
  //   glBufferData(target, int size, float[] data, usage)
  let data = null;
  let usage = c;
  let size = 0;
  if (a != null && typeof a === "object" && "byteLength" in a) {
    data = a;
    usage = b;
  } else {
    size = Number(a);
    if (b != null && typeof b === "object" && "byteLength" in b) data = b;
  }

  if (data != null) gl.bufferData(target, data, usage);
  else gl.bufferData(target, size, usage);
}

function glBufferSubData(lib, target, offset, a, b) {
  void lib;
  const gl = g();
  if (a == null) return;

  //   glBufferSubData(target, offset, float[] data)
  //   glBufferSubData(target, offset, int size, float[] data)
  let data;
  let size;
  if (typeof a === "object" && "byteLength" in a) {
    data = a;
    size = a.byteLength;
  } else {
    size = Number(a);
    data = b;
    if (data == null) return;
  }

  const elementBytes = data.BYTES_PER_ELEMENT || 1;
  if (size > 0 && size < data.byteLength) {
    gl.bufferSubData(
      target,
      Number(offset),
      data.subarray(0, Math.floor(size / elementBytes))
    );
  } else {
    gl.bufferSubData(target, Number(offset), data);
  }
}

function glGetBufferSubData(lib, target, offset, size, data) {
  void lib;
  const gl = g();
  const bytes = Number(size);
  const elementBytes = data.BYTES_PER_ELEMENT || 1;
  gl.getBufferSubData(
    target,
    Number(offset),
    data.subarray(0, Math.floor(bytes / elementBytes))
  );
}

function glCopyBufferSubData(lib, readTarget, writeTarget, readOffset, writeOffset, size) {
  void lib;
  g().copyBufferSubData(
    readTarget,
    writeTarget,
    Number(readOffset),
    Number(writeOffset),
    Number(size)
  );
}

function glIsBuffer(lib, buffer) {
  void lib;
  return g().isBuffer(bufferOf(buffer));
}

function glMapBuffer(lib, target, access) {
  void lib;
  void target;
  void access;
  warnUnsupported("glMapBuffer");
  return 0;
}

function glMapBufferRange(lib, target, offset, length, access) {
  void lib;
  void target;
  void offset;
  void length;
  void access;
  warnUnsupported("glMapBufferRange");
  return 0;
}

function glUnmapBuffer(lib, target) {
  void lib;
  void target;
  warnUnsupported("glUnmapBuffer");
  return true;
}

/* ------------------------------ VAOs ------------------------------- */

// WebGL2 creates VAOs one at a time (createVertexArray) instead of desktop's
// glGenVertexArrays(n, ids), so keep integer handles for Java.
const vaoObjects = new Map();
let nextVaoHandle = 1;

// WebGL also creates buffers, textures, framebuffers and renderbuffers one at
// a time, so the same handle scheme applies to all of them.
const bufferObjects = new Map();
const textureObjects = new Map();
const framebufferObjects = new Map();
const renderbufferObjects = new Map();
let nextBufferHandle = 1;
let nextTextureHandle = 1;
let nextFramebufferHandle = 1;
let nextRenderbufferHandle = 1;

function vaoOf(handle) {
  if (Number(handle) === 0) return null;
  return vaoObjects.get(handle) ?? handle;
}

function objectOf(map, handle) {
  if (Number(handle) === 0) return null;
  return map.get(handle) ?? handle;
}

function bufferOf(handle) {
  return objectOf(bufferObjects, handle);
}

function textureOf(handle) {
  return objectOf(textureObjects, handle);
}

function framebufferOf(handle) {
  return objectOf(framebufferObjects, handle);
}

function renderbufferOf(handle) {
  return objectOf(renderbufferObjects, handle);
}

function genObjects(map, allocate, count, out, next) {
  for (let i = 0; i < Number(count); i++) {
    const object = allocate();
    const handle = next();
    map.set(handle, object);
    out[i] = handle;
  }
}

function deleteObjects(map, destroy, count, handles) {
  for (let i = 0; i < Number(count); i++) {
    const handle = handles[i];
    const object = map.get(handle);
    if (object) destroy(object);
    map.delete(handle);
  }
}

function glGenVertexArrays(lib, count, out) {
  void lib;
  const gl = g();
  const n = Number(count);
  for (let i = 0; i < n; i++) {
    const vao = gl.createVertexArray();
    const handle = nextVaoHandle++;
    vaoObjects.set(handle, vao);
    out[i] = handle;
  }
}

function glBindVertexArray(lib, array) {
  void lib;
  g().bindVertexArray(vaoOf(array));
}

function glDeleteVertexArrays(lib, count, arrays) {
  void lib;
  const gl = g();
  const n = Number(count);
  for (let i = 0; i < n; i++) {
    const handle = arrays[i];
    const vao = vaoObjects.get(handle);
    if (vao) gl.deleteVertexArray(vao);
    vaoObjects.delete(handle);
  }
}

function glIsVertexArray(lib, array) {
  void lib;
  return g().isVertexArray(vaoOf(array));
}

/* ----------------------------- shaders ----------------------------- */

function glCreateShader(lib, type) {
  void lib;
  const gl = g();
  const shader = gl.createShader(type);
  if (!shader) return 0;
  const handle = nextShaderHandle++;
  shaderObjects.set(handle, shader);
  shaderStage.set(handle, type);
  return handle;
}

function glShaderSource(lib, shaderHandle, source) {
  void lib;
  const gl = g();
  const shader = shaderOf(shaderHandle);
  const raw = Array.isArray(source)
    ? source.join("\n")
    : source == null
      ? ""
      : String(source);
  const stage =
    shaderStage.get(shaderHandle) === gl.VERTEX_SHADER
      ? "vertex"
      : shaderStage.get(shaderHandle) === gl.FRAGMENT_SHADER
        ? "fragment"
        : "unknown";

  const patched = patchShaderSource(raw, stage);
  patchedSources.set(shaderHandle, patched.source);
  gl.shaderSource(shader, patched.source);

  if (patched.notes.length > 0) {
    console.info(`[opengl] shader ${shaderHandle}: ${patched.notes.join("; ")}`);
  }
}

function glCompileShader(lib, shaderHandle) {
  void lib;
  const gl = g();
  const shader = shaderOf(shaderHandle);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(shader) || "(no compiler log)";
    const src = patchedSources.get(shaderHandle) || "";
    console.error(`[opengl] shader ${shaderHandle} compile failed:\n${log}\n--- source ---\n${src}`);
  }
}

function glGetShaderiv(lib, shaderHandle, pname) {
  void lib;
  const gl = g();
  const shader = shaderOf(shaderHandle);
  if (pname === GL.COMPILE_STATUS) {
    return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? 1 : 0;
  }
  return gl.getShaderParameter(shader, pname);
}

function glGetShaderInfoLog(lib, shaderHandle) {
  void lib;
  return g().getShaderInfoLog(shaderOf(shaderHandle)) || "";
}

function glDeleteShader(lib, shaderHandle) {
  void lib;
  g().deleteShader(shaderOf(shaderHandle));
  shaderObjects.delete(shaderHandle);
  patchedSources.delete(shaderHandle);
  shaderStage.delete(shaderHandle);
}

function glIsShader(lib, shaderHandle) {
  void lib;
  return g().isShader(shaderOf(shaderHandle));
}

function glCreateProgram(lib) {
  void lib;
  const program = g().createProgram();
  if (!program) return 0;
  const handle = nextProgramHandle++;
  programObjects.set(handle, program);
  return handle;
}

function glAttachShader(lib, programHandle, shaderHandle) {
  void lib;
  g().attachShader(programOf(programHandle), shaderOf(shaderHandle));
}

function glDetachShader(lib, programHandle, shaderHandle) {
  void lib;
  g().detachShader(programOf(programHandle), shaderOf(shaderHandle));
}

function glBindAttribLocation(lib, programHandle, index, name) {
  void lib;
  g().bindAttribLocation(programOf(programHandle), index, name);
}

function glLinkProgram(lib, programHandle) {
  void lib;
  const gl = g();
  const program = programOf(programHandle);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error(`[opengl] program ${programHandle} link failed:\n${gl.getProgramInfoLog(program) || "(no log)"}`);
  }
}

function glGetProgramiv(lib, programHandle, pname) {
  void lib;
  const gl = g();
  const program = programOf(programHandle);
  if (pname === GL.LINK_STATUS) {
    return gl.getProgramParameter(program, gl.LINK_STATUS) ? 1 : 0;
  }
  return gl.getProgramParameter(program, pname);
}

function glGetProgramInfoLog(lib, programHandle) {
  void lib;
  return g().getProgramInfoLog(programOf(programHandle)) || "";
}

function glUseProgram(lib, programHandle) {
  void lib;
  g().useProgram(programOf(programHandle));
}

function glDeleteProgram(lib, programHandle) {
  void lib;
  g().deleteProgram(programOf(programHandle));
  programObjects.delete(programHandle);
}

function glIsProgram(lib, programHandle) {
  void lib;
  return g().isProgram(programOf(programHandle));
}

function glGetAttribLocation(lib, programHandle, name) {
  void lib;
  return g().getAttribLocation(programOf(programHandle), name);
}

function glGetUniformLocation(lib, programHandle, name) {
  void lib;
  const location = g().getUniformLocation(programOf(programHandle), name);
  if (location == null) return -1;
  const handle = nextUniformHandle++;
  uniformObjects.set(handle, location);
  return handle;
}

function glBindFragDataLocation(lib, program, color, name) {
  void lib;
  void program;
  void color;
  void name;
  warnUnsupported("glBindFragDataLocation (rewrite the shader with layout(location = N))");
}

function glUniform1i(lib, location, value) {
  void lib;
  g().uniform1i(uniformOf(location), value);
}

function glUniform1f(lib, location, value) {
  void lib;
  g().uniform1f(uniformOf(location), value);
}

function glUniform2f(lib, location, x, y) {
  void lib;
  g().uniform2f(uniformOf(location), x, y);
}

function glUniform2i(lib, location, x, y) {
  void lib;
  g().uniform2i(uniformOf(location), x, y);
}

function glUniform3f(lib, location, x, y, z) {
  void lib;
  g().uniform3f(uniformOf(location), x, y, z);
}

function glUniform4f(lib, location, x, y, z, w) {
  void lib;
  g().uniform4f(uniformOf(location), x, y, z, w);
}

function glUniform1fv(lib, location, count, value) {
  void lib;
  g().uniform1fv(uniformOf(location), f32(value));
}

function glUniform2fv(lib, location, count, value) {
  void lib;
  g().uniform2fv(uniformOf(location), f32(value));
}

function glUniform3fv(lib, location, count, value) {
  void lib;
  g().uniform3fv(uniformOf(location), f32(value));
}

function glUniform4fv(lib, location, count, value) {
  void lib;
  g().uniform4fv(uniformOf(location), f32(value));
}

function glUniform1iv(lib, location, count, value) {
  void lib;
  g().uniform1iv(uniformOf(location), i32(value));
}

function glUniform2iv(lib, location, count, value) {
  void lib;
  g().uniform2iv(uniformOf(location), i32(value));
}

function glUniformMatrix3fv(lib, location, a, b, c) {
  void lib;
  const transpose = c !== undefined ? Boolean(b) : Boolean(a);
  const value = c !== undefined ? c : b;
  g().uniformMatrix3fv(uniformOf(location), transpose, f32(value));
}

function glUniformMatrix4fv(lib, location, a, b, c) {
  void lib;
  const transpose = c !== undefined ? Boolean(b) : Boolean(a);
  const value = c !== undefined ? c : b;
  g().uniformMatrix4fv(uniformOf(location), transpose, f32(value));
}

function glGetUniformBlockIndex(lib, programHandle, name) {
  void lib;
  return g().getUniformBlockIndex(programOf(programHandle), name);
}

function glUniformBlockBinding(lib, programHandle, blockIndex, binding) {
  void lib;
  g().uniformBlockBinding(programOf(programHandle), blockIndex, binding);
}

/* ----------------------------- textures ---------------------------- */

function glGenTextures(lib, count, out) {
  void lib;
  const gl = g();
  genObjects(textureObjects, () => gl.createTexture(), count, out, () => nextTextureHandle++);
}

function glBindTexture(lib, target, texture) {
  void lib;
  g().bindTexture(target, textureOf(texture));
}

function glActiveTexture(lib, texture) {
  void lib;
  g().activeTexture(texture);
}

function glTexParameteri(lib, target, pname, param) {
  void lib;
  g().texParameteri(target, pname, param);
}

function glTexParameterf(lib, target, pname, param) {
  void lib;
  g().texParameterf(target, pname, param);
}

function glTexImage2D(
  lib,
  target,
  level,
  internalformat,
  width,
  height,
  border,
  format,
  type,
  pixels
) {
  void lib;
  g().texImage2D(
    target,
    level,
    internalformat,
    width,
    height,
    border,
    format,
    type,
    u8(pixels)
  );
}

function glTexSubImage2D(
  lib,
  target,
  level,
  xoffset,
  yoffset,
  width,
  height,
  format,
  type,
  pixels
) {
  void lib;
  g().texSubImage2D(
    target,
    level,
    xoffset,
    yoffset,
    width,
    height,
    format,
    type,
    u8(pixels)
  );
}

function glTexStorage2D(lib, target, levels, internalformat, width, height) {
  void lib;
  g().texStorage2D(target, levels, internalformat, width, height);
}

function glGenerateMipmap(lib, target) {
  void lib;
  g().generateMipmap(target);
}

function glDeleteTextures(lib, count, textures) {
  void lib;
  const gl = g();
  deleteObjects(textureObjects, (texture) => gl.deleteTexture(texture), count, textures);
}

function glIsTexture(lib, texture) {
  void lib;
  return g().isTexture(textureOf(texture));
}

/* ----------------------------- draw calls -------------------------- */

function glDrawArrays(lib, mode, first, count) {
  void lib;
  g().drawArrays(mode, first, count);
}

function glDrawElements(lib, mode, count, type, indices) {
  void lib;
  const gl = g();
  const offset = typeof indices === "number" ? indices : 0;
  gl.drawElements(mode, count, type, offset);
}

function glDrawArraysInstanced(lib, mode, first, count, instanceCount) {
  void lib;
  g().drawArraysInstanced(mode, first, count, instanceCount);
}

function glDrawElementsInstanced(lib, mode, count, type, indices, instanceCount) {
  void lib;
  const gl = g();
  const offset = typeof indices === "number" ? indices : 0;
  gl.drawElementsInstanced(mode, count, type, offset, instanceCount);
}

function glVertexAttribPointer(lib, index, size, type, normalized, stride, pointer) {
  void lib;
  g().vertexAttribPointer(index, size, type, Boolean(normalized), stride, pointer);
}

function glVertexAttribIPointer(lib, index, size, type, stride, pointer) {
  void lib;
  g().vertexAttribIPointer(index, size, type, stride, pointer);
}

function glEnableVertexAttribArray(lib, index) {
  void lib;
  g().enableVertexAttribArray(index);
}

function glDisableVertexAttribArray(lib, index) {
  void lib;
  g().disableVertexAttribArray(index);
}

function glVertexAttribDivisor(lib, index, divisor) {
  void lib;
  g().vertexAttribDivisor(index, divisor);
}

/* --------------------------- framebuffers -------------------------- */

function glGenFramebuffers(lib, count, out) {
  void lib;
  const gl = g();
  genObjects(
    framebufferObjects,
    () => gl.createFramebuffer(),
    count,
    out,
    () => nextFramebufferHandle++
  );
}

function glBindFramebuffer(lib, target, framebuffer) {
  void lib;
  g().bindFramebuffer(target, framebufferOf(framebuffer));
}

function glFramebufferTexture2D(lib, target, attachment, textarget, texture, level) {
  void lib;
  g().framebufferTexture2D(
    target,
    attachment,
    textarget,
    textureOf(texture),
    level
  );
}

function glFramebufferRenderbuffer(lib, target, attachment, renderbuffertarget, renderbuffer) {
  void lib;
  g().framebufferRenderbuffer(
    target,
    attachment,
    renderbuffertarget,
    renderbufferOf(renderbuffer)
  );
}

function glCheckFramebufferStatus(lib, target) {
  void lib;
  return g().checkFramebufferStatus(target);
}

function glDeleteFramebuffers(lib, count, framebuffers) {
  void lib;
  const gl = g();
  deleteObjects(
    framebufferObjects,
    (framebuffer) => gl.deleteFramebuffer(framebuffer),
    count,
    framebuffers
  );
}

function glDrawBuffers(lib, count, buffers) {
  void lib;
  const values = i32(buffers);
  g().drawBuffers(values.subarray(0, Number(count)));
}

function glReadBuffer(lib, src) {
  void lib;
  g().readBuffer(src);
}

function glBlitFramebuffer(
  lib,
  srcX0,
  srcY0,
  srcX1,
  srcY1,
  dstX0,
  dstY0,
  dstX1,
  dstY1,
  mask,
  filter
) {
  void lib;
  g().blitFramebuffer(
    srcX0,
    srcY0,
    srcX1,
    srcY1,
    dstX0,
    dstY0,
    dstX1,
    dstY1,
    mask,
    filter
  );
}

function glGenRenderbuffers(lib, count, out) {
  void lib;
  const gl = g();
  genObjects(
    renderbufferObjects,
    () => gl.createRenderbuffer(),
    count,
    out,
    () => nextRenderbufferHandle++
  );
}

function glBindRenderbuffer(lib, target, renderbuffer) {
  void lib;
  g().bindRenderbuffer(target, renderbufferOf(renderbuffer));
}

function glRenderbufferStorage(lib, target, internalformat, width, height) {
  void lib;
  g().renderbufferStorage(target, internalformat, width, height);
}

function glRenderbufferStorageMultisample(lib, target, samples, internalformat, width, height) {
  void lib;
  g().renderbufferStorageMultisample(target, samples, internalformat, width, height);
}

function glDeleteRenderbuffers(lib, count, renderbuffers) {
  void lib;
  const gl = g();
  deleteObjects(
    renderbufferObjects,
    (renderbuffer) => gl.deleteRenderbuffer(renderbuffer),
    count,
    renderbuffers
  );
}

function glReadPixels(lib, x, y, width, height, format, type, pixels) {
  void lib;
  g().readPixels(x, y, width, height, format, type, u8(pixels));
}

function glGetInternalformativ(lib, target, internalformat, pname, bufSize, params) {
  void lib;
  const value = g().getInternalformatParameter(target, internalformat, pname);
  if (Array.isArray(value) || value instanceof Int32Array) {
    for (let i = 0; i < params.length && i < value.length; i++) params[i] = value[i];
  } else {
    params[0] = value;
  }
  void bufSize;
}

/* ------------------------------ sync ------------------------------- */

function glFenceSync(lib, condition, flags) {
  void lib;
  void condition;
  void flags;
  // WebGL2 returns a WebGLSync object, which cannot be represented as a jlong.
  warnUnsupported("glFenceSync");
  return 0;
}

function glClientWaitSync(lib, sync, flags, timeout) {
  void lib;
  void sync;
  void flags;
  void timeout;
  return 0x911a; // GL_ALREADY_SIGNALED
}

function glDeleteSync(lib, sync) {
  void lib;
  void sync;
}

function glWaitSync(lib, sync, flags, timeout) {
  void lib;
  void sync;
  void flags;
  void timeout;
}

/* ------------------------------ misc ------------------------------- */

function glFinish(lib) {
  void lib;
  g().finish();
}

function glFlush(lib) {
  void lib;
  g().flush();
}

function glBindBufferBase(lib, target, index, buffer) {
  void lib;
  g().bindBufferBase(target, index, bufferOf(buffer));
}

function glBindBufferRange(lib, target, index, buffer, offset, size) {
  void lib;
  g().bindBufferRange(target, index, bufferOf(buffer), Number(offset), Number(size));
}

function glGetIntegeri_v(lib, target, index, out) {
  void lib;
  const value = g().getIndexedParameter(target, index);
  out[0] = value;
}

function glGetInteger64v(lib, pname, out) {
  void lib;
  const value = g().getParameter(pname);
  out[0] = value;
}

/* ------------------------------------------------------------------ */

const impl = {
  glClear,
  glClearColor,
  glClearDepth,
  glClearStencil,
  glViewport,
  glScissor,
  glEnable,
  glDisable,
  glIsEnabled,
  glBlendFunc,
  glBlendFuncSeparate,
  glBlendEquation,
  glBlendEquationSeparate,
  glBlendColor,
  glDepthFunc,
  glDepthMask,
  glDepthRange,
  glCullFace,
  glFrontFace,
  glColorMask,
  glStencilFunc,
  glStencilOp,
  glStencilMask,
  glPolygonOffset,
  glLineWidth,
  glPointSize,
  glPolygonMode,
  glPixelStorei,
  glHint,
  glGetError,
  glGetString,
  glGetStringi,
  glGetIntegerv,
  glGetFloatv,
  glGetBooleanv,
  glGenBuffers,
  glDeleteBuffers,
  glBindBuffer,
  glBufferData,
  glBufferSubData,
  glGetBufferSubData,
  glCopyBufferSubData,
  glIsBuffer,
  glMapBuffer,
  glMapBufferRange,
  glUnmapBuffer,
  glGenVertexArrays,
  glBindVertexArray,
  glDeleteVertexArrays,
  glIsVertexArray,
  glCreateShader,
  glShaderSource,
  glCompileShader,
  glGetShaderiv,
  glGetShaderInfoLog,
  glDeleteShader,
  glIsShader,
  glCreateProgram,
  glAttachShader,
  glDetachShader,
  glBindAttribLocation,
  glLinkProgram,
  glGetProgramiv,
  glGetProgramInfoLog,
  glUseProgram,
  glDeleteProgram,
  glIsProgram,
  glGetAttribLocation,
  glGetUniformLocation,
  glBindFragDataLocation,
  glUniform1i,
  glUniform1f,
  glUniform2f,
  glUniform2i,
  glUniform3f,
  glUniform4f,
  glUniform1fv,
  glUniform2fv,
  glUniform3fv,
  glUniform4fv,
  glUniform1iv,
  glUniform2iv,
  glUniformMatrix3fv,
  glUniformMatrix4fv,
  glGetUniformBlockIndex,
  glUniformBlockBinding,
  glGenTextures,
  glBindTexture,
  glActiveTexture,
  glTexParameteri,
  glTexParameterf,
  glTexImage2D,
  glTexSubImage2D,
  glTexStorage2D,
  glGenerateMipmap,
  glDeleteTextures,
  glIsTexture,
  glDrawArrays,
  glDrawElements,
  glDrawArraysInstanced,
  glDrawElementsInstanced,
  glVertexAttribPointer,
  glVertexAttribIPointer,
  glEnableVertexAttribArray,
  glDisableVertexAttribArray,
  glVertexAttribDivisor,
  glGenFramebuffers,
  glBindFramebuffer,
  glFramebufferTexture2D,
  glFramebufferRenderbuffer,
  glCheckFramebufferStatus,
  glDeleteFramebuffers,
  glDrawBuffers,
  glReadBuffer,
  glBlitFramebuffer,
  glGenRenderbuffers,
  glBindRenderbuffer,
  glRenderbufferStorage,
  glRenderbufferStorageMultisample,
  glDeleteRenderbuffers,
  glReadPixels,
  glGetInternalformativ,
  glFenceSync,
  glClientWaitSync,
  glDeleteSync,
  glWaitSync,
  glFinish,
  glFlush,
  glBindBufferBase,
  glBindBufferRange,
  glGetIntegeri_v,
  glGetInteger64v,
};

const exported = Object.create(null);
for (const className of [
  "webgl_Gl",
  "org_lwjgl_opengl_GL11",
  "org_lwjgl_opengl_GL12",
  "org_lwjgl_opengl_GL13",
  "org_lwjgl_opengl_GL14",
  "org_lwjgl_opengl_GL15",
  "org_lwjgl_opengl_GL20",
  "org_lwjgl_opengl_GL21",
  "org_lwjgl_opengl_GL30",
  "org_lwjgl_opengl_GL31",
  "org_lwjgl_opengl_GL32",
  "org_lwjgl_opengl_GL33",
]) {
  for (const [name, fn] of Object.entries(impl)) {
    exported[`Java_${className}_${name}`] = fn;
  }
}

export default exported;
