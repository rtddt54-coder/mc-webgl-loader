/**
 * CheerpJ 5.0 native library: GLFW -> HTML5 canvas / WebGL2.
 *
 * Loaded either by:
 *     System.loadLibrary("lwjgl_glfw");   // -> /app/natives/lwjgl_glfw.js
 * or, as demo.html does, by passing the default export to
 *     cheerpjInit({ natives: { ...module.default } });
 *
 * CheerpJ calls the exported Java_<class>_<method> functions. Static native
 * methods receive (lib, ...javaArgs); `lib` is a CJ3Library handle and is not
 * needed here.
 *
 * This module implements the direct-native GLFW surface used by the facade
 * described in README.md. It does not implement stock LWJGL 3.3.1's
 * function-pointer/dlsym layer (that layer cannot run on CheerpJ).
 */

const GLFW = {
  // Window hints / attributes
  FOCUSED: 0x00020001,
  ICONIFIED: 0x00020002,
  RESIZABLE: 0x00020003,
  VISIBLE: 0x00020004,
  DECORATED: 0x00020005,
  AUTO_ICONIFY: 0x00020006,
  FLOATING: 0x00020007,
  MAXIMIZED: 0x00020008,
  CENTER_CURSOR: 0x00020009,
  TRANSPARENT_FRAMEBUFFER: 0x0002000a,
  HOVERED: 0x0002000b,
  FOCUS_ON_SHOW: 0x0002000c,
  MOUSE_PASSTHROUGH: 0x0002000d,
  POSITION_X: 0x0002000e,
  POSITION_Y: 0x0002000f,
  RESIZE_TOKEN: 0x00020010,

  CLIENT_API: 0x00022001,
  CONTEXT_VERSION_MAJOR: 0x00022002,
  CONTEXT_VERSION_MINOR: 0x00022003,
  CONTEXT_REVISION: 0x00022004,
  CONTEXT_ROBUSTNESS: 0x00022005,
  OPENGL_FORWARD_COMPAT: 0x00022006,
  OPENGL_DEBUG_CONTEXT: 0x00022007,
  OPENGL_PROFILE: 0x00022008,
  CONTEXT_RELEASE_BEHAVIOR: 0x00022009,
  CONTEXT_NO_ERROR: 0x0002200a,
  CONTEXT_CREATION_API: 0x0002200b,
  SCALE_TO_MONITOR: 0x0002200c,
  COCOA_RETINA_FRAMEBUFFER: 0x00023001,
  COCOA_FRAME_NAME: 0x00023002,
  COCOA_GRAPHICS_SWITCHING: 0x00023003,
  X11_CLASS_NAME: 0x00024001,
  X11_INSTANCE_NAME: 0x00024002,
  WIN32_KEYBOARD_MENU: 0x00025001,
  WIN32_SHOWDEFAULT: 0x00025002,

  OPENGL_API: 0x00030001,
  OPENGL_ES_API: 0x00030002,
  NO_API: 0x00030003,

  OPENGL_ANY_PROFILE: 0,
  OPENGL_CORE_PROFILE: 0x00032001,
  OPENGL_COMPAT_PROFILE: 0x00032002,

  CURSOR: 0x00033001,
  STICKY_KEYS: 0x00033002,
  STICKY_MOUSE_BUTTONS: 0x00033003,
  LOCK_KEY_MODS: 0x00033004,
  RAW_MOUSE_MOTION: 0x00033005,
  UNLIMITED_MOUSE_BUTTONS: 0x00033006,

  CURSOR_NORMAL: 0x00034001,
  CURSOR_HIDDEN: 0x00034002,
  CURSOR_DISABLED: 0x00034003,

  ANY_RELEASE_BEHAVIOR: 0,
  RELEASE_BEHAVIOR_FLUSH: 0x00035001,
  RELEASE_BEHAVIOR_NONE: 0x00035002,

  NATIVE_CONTEXT_API: 0x00036001,
  EGL_CONTEXT_API: 0x00036002,
  OSMESA_CONTEXT_API: 0x00036003,

  ARROW_CURSOR: 0x00036001,
  IBEAM_CURSOR: 0x00036002,
  CROSSHAIR_CURSOR: 0x00036003,
  HAND_CURSOR: 0x00036004,
  HRESIZE_CURSOR: 0x00036005,
  VRESIZE_CURSOR: 0x00036006,

  CONNECTED: 0x00040001,
  DISCONNECTED: 0x00040002,
  JOYSTICK_HAT_BUTTONS: 0x00050001,
  COCOA_CHDIR_RESOURCES: 0x00051001,
  COCOA_MENUBAR: 0x00051002,

  // Keys (only the common ones; enough for Minecraft's key polling)
  KEY_SPACE: 32,
  KEY_APOSTROPHE: 39,
  KEY_COMMA: 44,
  KEY_MINUS: 45,
  KEY_PERIOD: 46,
  KEY_SLASH: 47,
  KEY_0: 48,
  KEY_1: 49,
  KEY_2: 50,
  KEY_3: 51,
  KEY_4: 52,
  KEY_5: 53,
  KEY_6: 54,
  KEY_7: 55,
  KEY_8: 56,
  KEY_9: 57,
  KEY_SEMICOLON: 59,
  KEY_EQUAL: 61,
  KEY_A: 65,
  KEY_B: 66,
  KEY_C: 67,
  KEY_D: 68,
  KEY_E: 69,
  KEY_F: 70,
  KEY_G: 71,
  KEY_H: 72,
  KEY_I: 73,
  KEY_J: 74,
  KEY_K: 75,
  KEY_L: 76,
  KEY_M: 77,
  KEY_N: 78,
  KEY_O: 79,
  KEY_P: 80,
  KEY_Q: 81,
  KEY_R: 82,
  KEY_S: 83,
  KEY_T: 84,
  KEY_U: 85,
  KEY_V: 86,
  KEY_W: 87,
  KEY_X: 88,
  KEY_Y: 89,
  KEY_Z: 90,
  KEY_LEFT_BRACKET: 91,
  KEY_BACKSLASH: 92,
  KEY_RIGHT_BRACKET: 93,
  KEY_GRAVE_ACCENT: 96,
  KEY_ESCAPE: 256,
  KEY_ENTER: 257,
  KEY_TAB: 258,
  KEY_BACKSPACE: 259,
  KEY_INSERT: 260,
  KEY_DELETE: 261,
  KEY_RIGHT: 262,
  KEY_LEFT: 263,
  KEY_DOWN: 264,
  KEY_UP: 265,
  KEY_PAGE_UP: 266,
  KEY_PAGE_DOWN: 267,
  KEY_HOME: 268,
  KEY_END: 269,
  KEY_CAPS_LOCK: 280,
  KEY_SCROLL_LOCK: 281,
  KEY_NUM_LOCK: 282,
  KEY_PRINT_SCREEN: 283,
  KEY_PAUSE: 284,
  KEY_F1: 290,
  KEY_F2: 291,
  KEY_F3: 292,
  KEY_F4: 293,
  KEY_F5: 294,
  KEY_F6: 295,
  KEY_F7: 296,
  KEY_F8: 297,
  KEY_F9: 298,
  KEY_F10: 299,
  KEY_F11: 300,
  KEY_F12: 301,
  KEY_LEFT_SHIFT: 340,
  KEY_LEFT_CONTROL: 341,
  KEY_LEFT_ALT: 342,
  KEY_LEFT_SUPER: 343,
  KEY_RIGHT_SHIFT: 344,
  KEY_RIGHT_CONTROL: 345,
  KEY_RIGHT_ALT: 346,
  KEY_RIGHT_SUPER: 347,
  KEY_MENU: 348,

  PRESS: 1,
  RELEASE: 0,
  REPEAT: 2,
};

const state = (globalThis.__mcglState ??= {
  canvas: null,
  gl: null,
  window: 0,
  created: false,
  shouldClose: false,
  width: 1280,
  height: 720,
  hints: new Map(),
  start: (globalThis.performance?.now?.() ?? Date.now()),
  procNames: new Map(),
  procs: new Map(),
  nextProc: 16,
  keys: new Map(),
  mouseButtons: new Map(),
  mouseX: 0,
  mouseY: 0,
  scrollX: 0,
  scrollY: 0,
  title: "",
  callbacks: Object.create(null),
  resizeObserver: null,
  dpr: 1,
  cursorMode: GLFW.CURSOR_NORMAL,
  pointerLocked: false,
});

function nowSeconds() {
  return ((globalThis.performance?.now?.() ?? Date.now()) - state.start) / 1000;
}

function ensureCanvas() {
  if (state.canvas) return state.canvas;

  let canvas = document.getElementById("canvas");
  if (!canvas) {
    canvas = document.createElement("canvas");
    canvas.id = "canvas";
    document.body.appendChild(canvas);
  }
  state.canvas = canvas;

  // Make the canvas usable as a full-page surface without relying on page CSS.
  if (!canvas.style.width) canvas.style.width = "100vw";
  if (!canvas.style.height) canvas.style.height = "100vh";
  canvas.style.display = "block";
  canvas.style.touchAction = "none";
  canvas.tabIndex = 0;

  state.dpr = Math.max(1, Math.min(globalThis.devicePixelRatio || 1, 2));

  if (typeof ResizeObserver !== "undefined") {
    state.resizeObserver = new ResizeObserver(() => resizeToDisplay());
    state.resizeObserver.observe(canvas);
  }
  globalThis.addEventListener?.("resize", resizeToDisplay);

  installInputListeners(canvas);
  return canvas;
}

function ensureContext() {
  const canvas = ensureCanvas();

  // The host page may have created the WebGL2 context already (the demo and
  // the Minecraft bootstrap both do). Adopt it instead of failing on a second
  // getContext() call for the same canvas.
  if (!state.gl && globalThis.__mcgl) {
    state.gl = globalThis.__mcgl;
    state.canvas = state.gl.canvas || canvas;
  }
  if (state.gl) return state.gl;

  const options = {
    alpha: false,
    antialias: false,
    depth: 24,
    stencil: 8,
    premultipliedAlpha: false,
    preserveDrawingBuffer: true,
    powerPreference: "high-performance",
    desynchronized: false,
    failIfMajorPerformanceCaveat: false,
  };

  const gl = canvas.getContext("webgl2", options);
  if (!gl) {
    throw new Error(
      "WebGL2 is not available. CheerpJ needs a browser with WebGL2 enabled."
    );
  }

  state.gl = gl;
  globalThis.__mcgl = gl;

  // Enable the extensions Minecraft's renderer usually benefits from. None of
  // these are required for the proof of concept.
  for (const name of [
    "EXT_color_buffer_float",
    "EXT_color_buffer_half_float",
    "EXT_float_blend",
    "EXT_texture_filter_anisotropic",
    "OES_texture_float_linear",
    "WEBGL_debug_renderer_info",
    "WEBGL_lose_context",
  ]) {
    try {
      gl.getExtension(name);
    } catch {
      /* extension unavailable */
    }
  }

  gl.clearColor(0.05, 0.05, 0.08, 1.0);
  gl.clearDepth(1.0);
  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LEQUAL);
  gl.enable(gl.CULL_FACE);
  gl.cullFace(gl.BACK);
  gl.frontFace(gl.CCW);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4);

  // WebGL loses the drawing buffer on resize; keep the backing store in sync.
  canvas.addEventListener(
    "webglcontextlost",
    (event) => {
      event.preventDefault();
      console.error("[glfw] WebGL context lost");
    },
    false
  );
  canvas.addEventListener(
    "webglcontextrestored",
    () => {
      console.warn("[glfw] WebGL context restored; resources must be recreated");
    },
    false
  );

  resizeToDisplay(true);
  return gl;
}

function resizeToDisplay(force = false) {
  const canvas = state.canvas;
  const gl = state.gl;
  if (!canvas) return;

  state.dpr = Math.max(1, Math.min(globalThis.devicePixelRatio || 1, 2));
  const cssWidth = Math.max(1, Math.round(canvas.clientWidth || state.width));
  const cssHeight = Math.max(1, Math.round(canvas.clientHeight || state.height));
  const pixelWidth = Math.max(1, Math.round(cssWidth * state.dpr));
  const pixelHeight = Math.max(1, Math.round(cssHeight * state.dpr));

  const changed =
    force ||
    canvas.width !== pixelWidth ||
    canvas.height !== pixelHeight ||
    state.width !== cssWidth ||
    state.height !== cssHeight;

  if (!changed) return;

  state.width = cssWidth;
  state.height = cssHeight;
  canvas.width = pixelWidth;
  canvas.height = pixelHeight;

  if (gl) gl.viewport(0, 0, pixelWidth, pixelHeight);

  if (state.callbacks.windowSize) {
    invokeJava(state.callbacks.windowSize, state.window, cssWidth, cssHeight);
  }
  if (state.callbacks.windowSize) {
    invokeJava(state.callbacks.windowSize, state.window, cssWidth, cssHeight);
  }
  const cb = state.callbacks.framebufferSize;
  if (cb) invokeJava(cb, state.window, pixelWidth, pixelHeight);
}

function invokeJava(callback, ...args) {
  if (callback == null) return;
  try {
    if (typeof callback === "function") {
      const result = callback(...args);
      if (result && typeof result.catch === "function") {
        result.catch((error) => console.warn("[glfw] callback rejected", error));
      }
      return;
    }
    if (typeof callback.invoke === "function") {
      const result = callback.invoke(...args);
      if (result && typeof result.catch === "function") {
        result.catch((error) => console.warn("[glfw] callback rejected", error));
      }
      return;
    }
    console.warn("[glfw] unsupported callback object", callback);
  } catch (error) {
    console.warn("[glfw] callback threw", error);
  }
}

const CODE_TO_KEY = new Map([
  ["Space", GLFW.KEY_SPACE],
  ["Quote", GLFW.KEY_APOSTROPHE],
  ["Comma", GLFW.KEY_COMMA],
  ["Minus", GLFW.KEY_MINUS],
  ["Period", GLFW.KEY_PERIOD],
  ["Slash", GLFW.KEY_SLASH],
  ["Semicolon", GLFW.KEY_SEMICOLON],
  ["Equal", GLFW.KEY_EQUAL],
  ["Backslash", GLFW.KEY_BACKSLASH],
  ["BracketLeft", GLFW.KEY_LEFT_BRACKET],
  ["BracketRight", GLFW.KEY_RIGHT_BRACKET],
  ["Backquote", GLFW.KEY_GRAVE_ACCENT],
  ["Escape", GLFW.KEY_ESCAPE],
  ["Enter", GLFW.KEY_ENTER],
  ["Tab", GLFW.KEY_TAB],
  ["Backspace", GLFW.KEY_BACKSPACE],
  ["Insert", GLFW.KEY_INSERT],
  ["Delete", GLFW.KEY_DELETE],
  ["ArrowRight", GLFW.KEY_RIGHT],
  ["ArrowLeft", GLFW.KEY_LEFT],
  ["ArrowDown", GLFW.KEY_DOWN],
  ["ArrowUp", GLFW.KEY_UP],
  ["PageUp", GLFW.KEY_PAGE_UP],
  ["PageDown", GLFW.KEY_PAGE_DOWN],
  ["Home", GLFW.KEY_HOME],
  ["End", GLFW.KEY_END],
  ["CapsLock", GLFW.KEY_CAPS_LOCK],
  ["ScrollLock", GLFW.KEY_SCROLL_LOCK],
  ["NumLock", GLFW.KEY_NUM_LOCK],
  ["PrintScreen", GLFW.KEY_PRINT_SCREEN],
  ["Pause", GLFW.KEY_PAUSE],
  ["ShiftLeft", GLFW.KEY_LEFT_SHIFT],
  ["ControlLeft", GLFW.KEY_LEFT_CONTROL],
  ["AltLeft", GLFW.KEY_LEFT_ALT],
  ["MetaLeft", GLFW.KEY_LEFT_SUPER],
  ["ShiftRight", GLFW.KEY_RIGHT_SHIFT],
  ["ControlRight", GLFW.KEY_RIGHT_CONTROL],
  ["AltRight", GLFW.KEY_RIGHT_ALT],
  ["MetaRight", GLFW.KEY_RIGHT_SUPER],
  ["ContextMenu", GLFW.KEY_MENU],
]);

function keyForEvent(event) {
  if (CODE_TO_KEY.has(event.code)) return CODE_TO_KEY.get(event.code);

  if (/^Key[A-Z]$/.test(event.code)) {
    return event.code.charCodeAt(3);
  }
  if (/^Digit[0-9]$/.test(event.code)) {
    return 48 + Number(event.code.slice(5));
  }
  if (/^F([1-9]|1[0-9]|2[0-5])$/.test(event.code)) {
    return 289 + Number(event.code.slice(1));
  }
  if (event.key && event.key.length === 1) {
    const upper = event.key.toUpperCase();
    if (upper >= "A" && upper <= "Z") return upper.charCodeAt(0);
    if (upper >= "0" && upper <= "9") return upper.charCodeAt(0);
  }
  return -1;
}

function modsForEvent(event) {
  return (
    (event.shiftKey ? 0x0001 : 0) |
    (event.ctrlKey ? 0x0002 : 0) |
    (event.altKey ? 0x0004 : 0) |
    (event.metaKey ? 0x0008 : 0)
  );
}

function installInputListeners(canvas) {
  if (state.inputInstalled) return;
  state.inputInstalled = true;

  const onKey = (event, action) => {
    const key = keyForEvent(event);
    if (key >= 0) {
      state.keys.set(key, action === GLFW.RELEASE ? 0 : 1);
      invokeJava(
        state.callbacks.key,
        state.window,
        key,
        event.keyCode || 0,
        action,
        modsForEvent(event)
      );
    }
    if (action === GLFW.PRESS && event.key && event.key.length === 1) {
      invokeJava(state.callbacks.char, state.window, event.key.codePointAt(0));
    }
  };

  globalThis.addEventListener("keydown", (event) => {
    if (event.target === canvas || state.pointerLocked) {
      onKey(event, event.repeat ? GLFW.REPEAT : GLFW.PRESS);
      if (event.code === "F5" || event.code === "F11") return;
      event.preventDefault();
    }
  });

  globalThis.addEventListener("keyup", (event) => {
    if (event.target === canvas || state.pointerLocked) {
      onKey(event, GLFW.RELEASE);
    }
  });

  const updateMouse = (event) => {
    if (state.pointerLocked) {
      state.mouseX += event.movementX || 0;
      state.mouseY += event.movementY || 0;
    } else {
      const rect = canvas.getBoundingClientRect();
      state.mouseX = event.clientX - rect.left;
      state.mouseY = event.clientY - rect.top;
    }
    invokeJava(state.callbacks.cursorPos, state.window, state.mouseX, state.mouseY);
  };

  canvas.addEventListener("mousemove", updateMouse);
  canvas.addEventListener("mousedown", (event) => {
    state.mouseButtons.set(event.button, 1);
    invokeJava(
      state.callbacks.mouseButton,
      state.window,
      event.button,
      GLFW.PRESS,
      modsForEvent(event)
    );
    canvas.focus();
  });
  globalThis.addEventListener("mouseup", (event) => {
    state.mouseButtons.set(event.button, 0);
    invokeJava(
      state.callbacks.mouseButton,
      state.window,
      event.button,
      GLFW.RELEASE,
      modsForEvent(event)
    );
  });

  canvas.addEventListener(
    "wheel",
    (event) => {
      state.scrollX += event.deltaX / 100;
      state.scrollY += event.deltaY / 100;
      invokeJava(
        state.callbacks.scroll,
        state.window,
        event.deltaX / 100,
        event.deltaY / 100
      );
      event.preventDefault();
    },
    { passive: false }
  );

  document.addEventListener("pointerlockchange", () => {
    state.pointerLocked = document.pointerLockElement === canvas;
  });
}

function tokenFor(name) {
  if (!name) return 0;
  const existing = state.procNames.get(name);
  if (existing) return existing;

  // LWJGL only uses these as non-zero capability bits and opaque table keys;
  // the real calls go through the direct natives in lwjgl_opengl.js.
  const unsupported = new Set([
    "glMapBuffer",
    "glMapBufferRange",
    "glUnmapBuffer",
    "glGetTexImage",
    "glDrawElementsBaseVertex",
    "glPrimitiveRestartIndex",
    "glPolygonMode",
    "glProvokingVertex",
    "glClipPlane",
    "glPointSize",
  ]);
  if (unsupported.has(name)) return 0;

  const id = state.nextProc;
  state.nextProc += 4; // keep tokens word-aligned, like real addresses
  state.procNames.set(name, id);
  state.procs.set(id, name);
  return id;
}

function nextFrame() {
  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      resolve();
    };
    if (typeof requestAnimationFrame === "function") {
      requestAnimationFrame(finish);
      // rAF can be throttled in background tabs; do not stall forever.
      setTimeout(finish, 50);
    } else {
      setTimeout(finish, 16);
    }
  });
}

/* ------------------------------------------------------------------ */
/* Exported JNI methods                                                */
/* ------------------------------------------------------------------ */

async function glfwInit(lib) {
  void lib;
  ensureContext();
  state.created = true;
  return true;
}

function glfwTerminate(lib) {
  void lib;
  state.shouldClose = true;
  return undefined;
}

function glfwGetVersion(lib, major, minor, rev) {
  // GLFW 3.3.8 is what LWJGL 3.3.1 bundles.
  if (major) major[0] = 3;
  if (minor) minor[0] = 3;
  if (rev) rev[0] = 8;
}

function glfwGetVersionString(lib) {
  return "3.3.8 CheerpJ-WebGL2";
}

function glfwWindowHint(lib, hint, value) {
  state.hints.set(hint, value);
}

function glfwDefaultWindowHints(lib) {
  state.hints.clear();
}

function glfwCreateWindow(lib, width, height, title, monitor, share) {
  void lib;
  void monitor;
  void share;

  ensureContext();
  state.width = Math.max(1, width | 0);
  state.height = Math.max(1, height | 0);
  state.title = title == null ? "" : String(title);
  if (state.title) document.title = state.title;
  state.window = 1;
  state.shouldClose = false;

  const canvas = state.canvas;
  canvas.width = Math.max(1, Math.round(state.width * state.dpr));
  canvas.height = Math.max(1, Math.round(state.height * state.dpr));
  state.gl.viewport(0, 0, canvas.width, canvas.height);

  canvas.focus();
  return state.window;
}

function glfwDestroyWindow(lib, window) {
  void lib;
  if (window === state.window) {
    state.shouldClose = true;
    state.window = 0;
  }
}

function glfwMakeContextCurrent(lib, window) {
  void lib;
  ensureContext();
  state.window = window || 1;
  state.gl.viewport(
    0,
    0,
    state.canvas.width,
    state.canvas.height
  );
}

function glfwGetCurrentContext(lib) {
  void lib;
  return state.window;
}

function glfwSwapBuffers(lib, window) {
  void lib;
  void window;
  state.gl.flush();
}

async function glfwPollEvents(lib) {
  void lib;
  await nextFrame();
}

function glfwWaitEvents(lib) {
  return nextFrame();
}

async function glfwWaitEventsTimeout(lib, timeout) {
  void lib;
  const ms = Math.max(0, Number(timeout) * 1000);
  await Promise.race([nextFrame(), new Promise((r) => setTimeout(r, ms))]);
}

function glfwPostEmptyEvent(lib) {
  void lib;
}

function glfwGetProcAddress(lib, procname) {
  void lib;
  return tokenFor(procname == null ? "" : String(procname));
}

function glfwGetFramebufferSize(lib, window, width, height) {
  void lib;
  void window;
  ensureContext();
  if (width) width[0] = state.canvas.width;
  if (height) height[0] = state.canvas.height;
}

function glfwGetWindowSize(lib, window, width, height) {
  void lib;
  void window;
  if (width) width[0] = state.width;
  if (height) height[0] = state.height;
}

function glfwSetWindowSize(lib, window, width, height) {
  void lib;
  void window;
  state.width = Math.max(1, width | 0);
  state.height = Math.max(1, height | 0);
  if (state.canvas) {
    state.canvas.width = Math.round(state.width * state.dpr);
    state.canvas.height = Math.round(state.height * state.dpr);
  }
}

function glfwGetWindowPos(lib, window, x, y) {
  void lib;
  void window;
  if (x) x[0] = 0;
  if (y) y[0] = 0;
}

function glfwSetWindowPos(lib, window, x, y) {
  void lib;
  void window;
  void x;
  void y;
}

function glfwSetWindowTitle(lib, window, title) {
  void lib;
  void window;
  state.title = title == null ? "" : String(title);
  document.title = state.title;
}

function glfwSetWindowIcon(lib, window, count, images) {
  void lib;
  void window;
  void count;
  void images;
}

function glfwShowWindow(lib, window) {
  void lib;
  void window;
  if (state.canvas) state.canvas.style.visibility = "visible";
}

function glfwHideWindow(lib, window) {
  void lib;
  void window;
  if (state.canvas) state.canvas.style.visibility = "hidden";
}

function glfwFocusWindow(lib, window) {
  void lib;
  void window;
  state.canvas?.focus?.();
}

function glfwRequestWindowAttention(lib, window) {
  void lib;
  void window;
}

function glfwIconifyWindow(lib, window) {
  void lib;
  void window;
}

function glfwRestoreWindow(lib, window) {
  void lib;
  void window;
}

function glfwMaximizeWindow(lib, window) {
  void lib;
  void window;
}

function glfwSetWindowShouldClose(lib, window, value) {
  void lib;
  void window;
  state.shouldClose = Boolean(value);
}

function glfwWindowShouldClose(lib, window) {
  void lib;
  void window;
  return state.shouldClose;
}

function glfwSetWindowAttrib(lib, window, attrib, value) {
  void lib;
  void window;
  state.hints.set(attrib, value ? 1 : 0);
}

function glfwGetWindowAttrib(lib, window, attrib) {
  void lib;
  void window;
  switch (attrib) {
    case GLFW.FOCUSED:
    case GLFW.VISIBLE:
    case GLFW.HOVERED:
      return 1;
    case GLFW.ICONIFIED:
    case GLFW.MAXIMIZED:
      return 0;
    case GLFW.RESIZABLE:
    case GLFW.DECORATED:
      return state.hints.get(attrib) ?? 1;
    case GLFW.CLIENT_API:
      return GLFW.OPENGL_API;
    case GLFW.CONTEXT_VERSION_MAJOR:
      return 3;
    case GLFW.CONTEXT_VERSION_MINOR:
      return 3;
    case GLFW.OPENGL_PROFILE:
      return GLFW.OPENGL_CORE_PROFILE;
    default:
      return state.hints.get(attrib) ?? 0;
  }
}

function glfwSetWindowSizeLimits(lib, window, minWidth, minHeight, maxWidth, maxHeight) {
  void lib;
  void window;
  void minWidth;
  void minHeight;
  void maxWidth;
  void maxHeight;
}

function glfwSetWindowAspectRatio(lib, window, numer, denom) {
  void lib;
  void window;
  void numer;
  void denom;
}

function glfwSetWindowOpacity(lib, window, opacity) {
  void lib;
  void window;
  if (state.canvas) state.canvas.style.opacity = String(opacity);
}

function glfwGetWindowOpacity(lib, window) {
  void lib;
  void window;
  return state.canvas ? Number(state.canvas.style.opacity || 1) : 1;
}

function glfwGetWindowFrameSize(lib, window, left, top, right, bottom) {
  void lib;
  void window;
  if (left) left[0] = 0;
  if (top) top[0] = 0;
  if (right) right[0] = 0;
  if (bottom) bottom[0] = 0;
}

function glfwSetWindowUserPointer(lib, window, pointer) {
  void lib;
  void window;
  state.userPointer = pointer;
}

function glfwGetWindowUserPointer(lib, window) {
  void lib;
  void window;
  return state.userPointer ?? 0;
}

function glfwGetWindowMonitor(lib, window) {
  void lib;
  void window;
  return 0;
}

function glfwSetWindowMonitor(lib, window, monitor, x, y, width, height, refreshRate) {
  void lib;
  void window;
  void monitor;
  void x;
  void y;
  void refreshRate;
  glfwSetWindowSize(lib, window, width, height);
}

function glfwGetTime(lib) {
  void lib;
  return nowSeconds();
}

function glfwSetTime(lib, time) {
  void lib;
  state.start =
    (globalThis.performance?.now?.() ?? Date.now()) - Number(time) * 1000;
}

function glfwGetTimerValue(lib) {
  void lib;
  return Math.round(
    (globalThis.performance?.now?.() ?? Date.now()) * 1000
  );
}

function glfwGetTimerFrequency(lib) {
  void lib;
  return 1000000;
}

function glfwGetKey(lib, window, key) {
  void lib;
  void window;
  return state.keys.get(key) ? 1 : 0;
}

function glfwGetMouseButton(lib, window, button) {
  void lib;
  void window;
  return state.mouseButtons.get(button) ? 1 : 0;
}

function glfwGetCursorPos(lib, window, x, y) {
  void lib;
  void window;
  if (x) x[0] = state.mouseX;
  if (y) y[0] = state.mouseY;
}

function glfwSetCursorPos(lib, window, x, y) {
  void lib;
  void window;
  state.mouseX = Number(x);
  state.mouseY = Number(y);
}

function glfwSetInputMode(lib, window, mode, value) {
  void lib;
  void window;
  if (mode === GLFW.CURSOR) {
    state.cursorMode = value;
    if (value === GLFW.CURSOR_DISABLED) {
      state.canvas?.requestPointerLock?.()?.catch?.(() => {});
    } else if (state.pointerLocked) {
      document.exitPointerLock?.();
    }
    state.canvas.style.cursor =
      value === GLFW.CURSOR_HIDDEN || value === GLFW.CURSOR_DISABLED
        ? "none"
        : "default";
  }
}

function glfwGetInputMode(lib, window, mode) {
  void lib;
  void window;
  if (mode === GLFW.CURSOR) return state.cursorMode;
  return state.hints.get(mode) ?? 0;
}

function glfwRawMouseMotionSupported(lib) {
  void lib;
  return false;
}

function glfwGetKeyName(lib, key, scancode) {
  void lib;
  void key;
  void scancode;
  return null;
}

function glfwGetKeyScancode(lib, key) {
  void lib;
  return key;
}

function glfwSetClipboardString(lib, window, string) {
  void lib;
  void window;
  state.clipboard = string == null ? "" : String(string);
  try {
    globalThis.navigator?.clipboard?.writeText?.(state.clipboard)?.catch?.(() => {});
  } catch {
    /* clipboard permission denied */
  }
}

function glfwGetClipboardString(lib, window) {
  void lib;
  void window;
  return state.clipboard ?? "";
}

function glfwSetErrorCallback(lib, callback) {
  void lib;
  state.callbacks.error = callback;
}

function glfwGetError(lib, description) {
  void lib;
  if (description) description[0] = 0;
  return 0;
}

function glfwSetKeyCallback(lib, window, callback) {
  void lib;
  void window;
  state.callbacks.key = callback;
}

function glfwSetCharCallback(lib, window, callback) {
  void lib;
  void window;
  state.callbacks.char = callback;
}

function glfwSetCharModsCallback(lib, window, callback) {
  void lib;
  void window;
  state.callbacks.charMods = callback;
}

function glfwSetCursorPosCallback(lib, window, callback) {
  void lib;
  void window;
  state.callbacks.cursorPos = callback;
}

function glfwSetCursorEnterCallback(lib, window, callback) {
  void lib;
  void window;
  state.callbacks.cursorEnter = callback;
}

function glfwSetMouseButtonCallback(lib, window, callback) {
  void lib;
  void window;
  state.callbacks.mouseButton = callback;
}

function glfwSetScrollCallback(lib, window, callback) {
  void lib;
  void window;
  state.callbacks.scroll = callback;
}

function glfwSetFramebufferSizeCallback(lib, window, callback) {
  void lib;
  void window;
  state.callbacks.framebufferSize = callback;
}

function glfwSetWindowSizeCallback(lib, window, callback) {
  void lib;
  void window;
  state.callbacks.windowSize = callback;
}

function glfwSetWindowCloseCallback(lib, window, callback) {
  void lib;
  void window;
  state.callbacks.windowClose = callback;
}

function glfwSetWindowFocusCallback(lib, window, callback) {
  void lib;
  void window;
  state.callbacks.windowFocus = callback;
}

function glfwSetWindowIconifyCallback(lib, window, callback) {
  void lib;
  void window;
  state.callbacks.windowIconify = callback;
}

function glfwSetWindowMaximizeCallback(lib, window, callback) {
  void lib;
  void window;
  state.callbacks.windowMaximize = callback;
}

function glfwSetWindowContentScaleCallback(lib, window, callback) {
  void lib;
  void window;
  state.callbacks.windowContentScale = callback;
}

function glfwSetDropCallback(lib, window, callback) {
  void lib;
  void window;
  state.callbacks.drop = callback;
}

function glfwSetMonitorCallback(lib, callback) {
  void lib;
  state.callbacks.monitor = callback;
}

function glfwSetJoystickCallback(lib, callback) {
  void lib;
  state.callbacks.joystick = callback;
}

function glfwGetPrimaryMonitor(lib) {
  void lib;
  return 1;
}

function glfwGetMonitors(lib, count) {
  void lib;
  if (count) count[0] = 1;
  return 1;
}

function glfwGetMonitorPos(lib, monitor, x, y) {
  void lib;
  void monitor;
  if (x) x[0] = 0;
  if (y) y[0] = 0;
}

function glfwGetMonitorWorkarea(lib, monitor, x, y, width, height) {
  void lib;
  void monitor;
  if (x) x[0] = 0;
  if (y) y[0] = 0;
  if (width) width[0] = globalThis.screen?.width ?? 1920;
  if (height) height[0] = globalThis.screen?.height ?? 1080;
}

function glfwGetMonitorPhysicalSize(lib, monitor, widthMM, heightMM) {
  void lib;
  void monitor;
  if (widthMM) widthMM[0] = 0;
  if (heightMM) heightMM[0] = 0;
}

function glfwGetMonitorContentScale(lib, monitor, xscale, yscale) {
  void lib;
  void monitor;
  const scale = state.dpr;
  if (xscale) xscale[0] = scale;
  if (yscale) yscale[0] = scale;
}

function glfwGetMonitorName(lib, monitor) {
  void lib;
  void monitor;
  return "HTML5 display";
}

function glfwGetVideoMode(lib, monitor) {
  void lib;
  void monitor;
  // A real facade should return a memory block/struct. The demo does not use it.
  return 0;
}

function glfwGetVideoModes(lib, monitor, count) {
  void lib;
  void monitor;
  if (count) count[0] = 0;
  return 0;
}

function glfwSetGamma(lib, monitor, gamma) {
  void lib;
  void monitor;
  void gamma;
}

function glfwGetGammaRamp(lib, monitor) {
  void lib;
  void monitor;
  return 0;
}

function glfwSetGammaRamp(lib, monitor, ramp) {
  void lib;
  void monitor;
  void ramp;
}

function glfwSetMonitorUserPointer(lib, monitor, pointer) {
  void lib;
  void monitor;
  state.monitorUserPointer = pointer;
}

function glfwGetMonitorUserPointer(lib, monitor) {
  void lib;
  void monitor;
  return state.monitorUserPointer ?? 0;
}

function glfwCreateCursor(lib, image, xhot, yhot) {
  void lib;
  void image;
  void xhot;
  void yhot;
  return 1;
}

function glfwCreateStandardCursor(lib, shape) {
  void lib;
  void shape;
  return 1;
}

function glfwDestroyCursor(lib, cursor) {
  void lib;
  void cursor;
}

function glfwSetCursor(lib, window, cursor) {
  void lib;
  void window;
  void cursor;
}

function glfwJoystickPresent(lib, jid) {
  void lib;
  void jid;
  return false;
}

function glfwGetJoystickName(lib, jid) {
  void lib;
  void jid;
  return null;
}

function glfwGetGamepadState(lib, jid, stateOut) {
  void lib;
  void jid;
  void stateOut;
  return false;
}

function glfwUpdateGamepadMappings(lib, string) {
  void lib;
  void string;
  return false;
}

/* ------------------------------------------------------------------ */

const impl = {
  glfwInit,
  glfwTerminate,
  glfwGetVersion,
  glfwGetVersionString,
  glfwWindowHint,
  glfwDefaultWindowHints,
  glfwCreateWindow,
  glfwDestroyWindow,
  glfwMakeContextCurrent,
  glfwGetCurrentContext,
  glfwSwapBuffers,
  glfwPollEvents,
  glfwWaitEvents,
  glfwWaitEventsTimeout,
  glfwPostEmptyEvent,
  glfwGetProcAddress,
  glfwGetFramebufferSize,
  glfwGetWindowSize,
  glfwSetWindowSize,
  glfwGetWindowPos,
  glfwSetWindowPos,
  glfwSetWindowTitle,
  glfwSetWindowIcon,
  glfwShowWindow,
  glfwHideWindow,
  glfwFocusWindow,
  glfwRequestWindowAttention,
  glfwIconifyWindow,
  glfwRestoreWindow,
  glfwMaximizeWindow,
  glfwSetWindowShouldClose,
  glfwWindowShouldClose,
  glfwSetWindowAttrib,
  glfwGetWindowAttrib,
  glfwSetWindowSizeLimits,
  glfwSetWindowAspectRatio,
  glfwSetWindowOpacity,
  glfwGetWindowOpacity,
  glfwGetWindowFrameSize,
  glfwSetWindowUserPointer,
  glfwGetWindowUserPointer,
  glfwGetWindowMonitor,
  glfwSetWindowMonitor,
  glfwGetTime,
  glfwSetTime,
  glfwGetTimerValue,
  glfwGetTimerFrequency,
  glfwGetKey,
  glfwGetMouseButton,
  glfwGetCursorPos,
  glfwSetCursorPos,
  glfwSetInputMode,
  glfwGetInputMode,
  glfwRawMouseMotionSupported,
  glfwGetKeyName,
  glfwGetKeyScancode,
  glfwSetClipboardString,
  glfwGetClipboardString,
  glfwSetErrorCallback,
  glfwGetError,
  glfwSetKeyCallback,
  glfwSetCharCallback,
  glfwSetCharModsCallback,
  glfwSetCursorPosCallback,
  glfwSetCursorEnterCallback,
  glfwSetMouseButtonCallback,
  glfwSetScrollCallback,
  glfwSetFramebufferSizeCallback,
  glfwSetWindowSizeCallback,
  glfwSetWindowCloseCallback,
  glfwSetWindowFocusCallback,
  glfwSetWindowIconifyCallback,
  glfwSetWindowMaximizeCallback,
  glfwSetWindowContentScaleCallback,
  glfwSetDropCallback,
  glfwSetMonitorCallback,
  glfwSetJoystickCallback,
  glfwGetPrimaryMonitor,
  glfwGetMonitors,
  glfwGetMonitorPos,
  glfwGetMonitorWorkarea,
  glfwGetMonitorPhysicalSize,
  glfwGetMonitorContentScale,
  glfwGetMonitorName,
  glfwGetVideoMode,
  glfwGetVideoModes,
  glfwSetGamma,
  glfwGetGammaRamp,
  glfwSetGammaRamp,
  glfwSetMonitorUserPointer,
  glfwGetMonitorUserPointer,
  glfwCreateCursor,
  glfwCreateStandardCursor,
  glfwDestroyCursor,
  glfwSetCursor,
  glfwJoystickPresent,
  glfwGetJoystickName,
  glfwGetGamepadState,
  glfwUpdateGamepadMappings,
};

/**
 * Export the same implementation under two namespaces:
 *
 *   webgl.Demo                 - the runnable proof-of-concept harness
 *   org.lwjgl.glfw.GLFW        - the direct-native facade described in README
 *
 * The facade must declare these methods as `native`; stock LWJGL 3.3.1 does
 * not, and cannot be used here.
 */
// webgl_Glfw is the class that actually declares these methods in the demo.
// org_lwjgl_glfw_GLFW is reserved for the direct-native LWJGL facade described
// in README.md; stock LWJGL 3.3.1 cannot call it because its GLFW class wraps
// C function pointers instead of declaring native methods.
const exported = Object.create(null);
for (const className of ["webgl_Glfw", "org_lwjgl_glfw_GLFW"]) {
  for (const [name, fn] of Object.entries(impl)) {
    exported[`Java_${className}_${name}`] = fn;
  }
}

export default exported;
