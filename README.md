# Minecraft 1.20.1 on CheerpJ 5.0 — feasibility, corrected design, and a working WebGL2 shim

## TL;DR

Minecraft 1.20.1 **cannot** be booted by the build described in the request, for three
independent reasons:

1. **The requested native build is the wrong ABI.** CheerpJ does not run ELF `.so`
   files, and an Emscripten `-sSIDE_MODULE=1` module is built for Emscripten's
   dynamic linker, not CheerpJ's. CheerpJ *does* support WebAssembly shared libraries
   compiled for **its own** ABI — Leaning Technologies publishes
   [`cheerpj-wasm-libs`](https://github.com/leaningtech/cheerpj-wasm-libs) with
   `liblwjgl.so` and `libgl4es.so` — but that toolchain is not public, and the
   published library is **LWJGL 2.9.3**, not LWJGL 3.3.1.
2. **LWJGL 3.3.1 is not a JNI-per-function library.** Its `GLFW` class resolves C
   function pointers with `apiGetFunctionAddress` and calls them through
   `org.lwjgl.system.JNI`; GL functions dispatch through a thread-local function
   table populated from `glfwGetProcAddress`. A JavaScript native library exposes
   Java methods, not C symbol addresses, so `org.lwjgl.glfw.GLFW` fails during class
   initialisation.
3. **WebGL2 is not OpenGL 3.2 core.** Minecraft 1.20.1 uses features that GLES 3.0
   does not have (`GL_QUADS`, `glMapBufferRange`, `glDrawElementsBaseVertex`,
   `glBindFragDataLocation`, `glPolygonMode`, …) and desktop GLSL 1.50.

What *does* work today is demonstrated in [`demo.html`](demo.html): CheerpJ 5.0 runs
Java 17, calls JavaScript native methods, owns a WebGL2 canvas, rewrites a desktop
`#version 150` shader to `#version 300 es`, and draws a 180-frame animated triangle.
Run `./build.sh && node server.mjs`, then open <http://localhost:8080/demo.html>.

`index.html` is the requested Minecraft bootstrap. It is correct CheerpJ 5.0 launch
code, but it will stop at LWJGL's native-library initialisation. The page reports that
failure explicitly instead of hanging.

---

## 1. What CheerpJ 5.0 actually supports

Verified against the current documentation and against the published libraries:

- `cheerpjInit({ version: 17, wasmGC: true })` is valid in principle. Java 17 is
  supported. WasmGC needs a very recent browser (Chrome/Edge 137+, Firefox 153+,
  Safari 27+), and in testing with Chromium 152 the CheerpJ 5.0 WasmGC build aborted
  with `RuntimeError: illegal cast` during `cheerpjRunMain`. The demo therefore
  defaults to the classic backend; `?wasmGC=1` opts in.
- `/app/` is a read-only virtual mount of the served directory. `/files/` is writable
  and persistent (IndexedDB). JVM heap flags such as `-Xmx2048M` have no equivalent.
- There are **two** native extension mechanisms:

  **a. JavaScript native libraries / native methods.** `System.loadLibrary("name")`
  looks for `name.js` in `java.library.path`; the module's default export maps
  `Java_<mangled-class>_<method>` names to functions. The same functions can be
  passed directly to `cheerpjInit({ natives: { ... } })`, which avoids the virtual
  file-system lookup. Static methods receive `(lib, ...args)`, instance methods
  `(lib, self, ...args)`. Java arrays arrive by reference as typed arrays.

  **b. WebAssembly shared libraries built for CheerpJ.** A JS module can export
  `wasmModule: ArrayBuffer`; CheerpJ instantiates it and resolves `JNI_OnLoad` /
  `Java_*` symbols from the wasm module. `cheerpjInit({ libraries: { "libGL.so.1":
  "/app/.../libgl4es.so" } })` also maps a `dlopen` name to one of these modules.
  The binaries in `cheerpj-wasm-libs` are WebAssembly, not ELF, and use CheerpJ's
  imports and memory model — not Emscripten's.

  In testing, `System.loadLibrary("name")` with a `name.js` module failed even for
  the documentation's own example (`UnsatisfiedLinkError: no name in
  java.library.path`, after a one-byte Range probe of the good `.js` file). This may
  be a regression in the current CheerpJ build or its interaction with this Chromium
  version. The `natives:` option works, and that is what the demo uses.

- Native C/C++ *can* be compiled to WebAssembly for CheerpJ, but there is no public
  compiler or ABI documentation. That is a Leaning Technologies engagement
  (<https://cheerpj.com/contact/>), not an `emcc` flag.

Sources:

- <https://cheerpj.com/docs/guides/implementing-native-libraries>
- <https://cheerpj.com/docs/guides/implementing-native-methods>
- <https://cheerpj.com/docs/reference/cheerpjInit>
- <https://github.com/leaningtech/cheerpj-wasm-libs>
- <https://github.com/leaningtech/cheerpj-natives>

### 1.1 The published LWJGL 2 route (and why it is not 1.20.1)

`cheerpj-wasm-libs` is the authoritative example of the *working* architecture:

```text
lwjgl-2.9.3.jar
libraries/lwjgl.js        -> export default { wasmModule: <liblwjgl.so bytes> }
libraries/liblwjgl.so     -> LWJGL 2.9.3 JNI component, CheerpJ WASM ABI
libraries/libgl4es.so     -> gl4es, OpenGL 1.x/2.x -> GLES 2
```

That is how [Browsercraft](https://github.com/leaningtech/browsercraft) runs
Minecraft 1.2.5. It does not help with 1.20.1: the Java side is LWJGL 2, the GL side
is desktop OpenGL 1.x/2.x (via gl4es), and there is no OpenGL 3.x core profile.

---

## 2. What LWJGL 3.3.1 actually expects (verified from source)

LWJGL tag: `3.3.1` (<https://github.com/LWJGL/lwjgl3/tree/3.3.1>).

### 2.1 `org.lwjgl.system.MemoryUtil`

There is exactly **one** native method in `MemoryUtil`:

```java
public static native <T> T memGlobalRefToObject(long globalRef);
```

`nmemAlloc`, `nmemCalloc`, `nmemRealloc`, `nmemFree` and `nmemAlignedAlloc` are not
native in 3.3.1. They delegate to `MemoryManage`/`sun.misc.Unsafe`. A shim cannot
simply replace "malloc" symbols; the Java side is already doing raw memory access.

### 2.2 `org.lwjgl.glfw.GLFW`

`GLFW` has **no direct JNI methods** for `glfwInit`, `glfwCreateWindow`, etc. At
class initialisation it does this:

```java
private static final SharedLibrary GLFW = Library.loadNative(...);

public static final class Functions {
    public static final long
        Init = apiGetFunctionAddress(GLFW, "glfwInit"),
        CreateWindow = apiGetFunctionAddress(GLFW, "glfwCreateWindow"),
        ...
}
```

and then calls through `org.lwjgl.system.JNI.invoke*` with those addresses. The Java
signatures are:

```java
public static boolean glfwInit();
public static void    glfwWindowHint(int hint, int value);
public static long    glfwCreateWindow(int width, int height, CharSequence title,
                                       long monitor, long share);
public static void    glfwMakeContextCurrent(long window);
public static void    glfwSwapBuffers(long window);
public static void    glfwPollEvents();
public static long    glfwGetProcAddress(CharSequence procname);
public static void    glfwGetFramebufferSize(long window, int[] width, int[] height);
public static boolean glfwWindowShouldClose(long window);
```

`Library.loadNative` can fall back to `System.loadLibrary`, but
`apiGetFunctionAddress` still needs a native symbol table. A JS native library
exposes Java methods, not C symbols, so `Functions.Init` cannot be resolved and
`GLFW` class initialisation fails.

### 2.3 `org.lwjgl.opengl.GL11` … `GL33`

The GL classes do have direct native methods, e.g.:

```java
public static native void nglGenBuffers(int n, long buffers);        // GL15C
public static native void nglShaderSource(int shader, int count,
                                          long strings, long length); // GL20C
public static native void glClear(int mask);                          // GL11
```

The generated C bodies do **not** call the GL function directly. They fetch a
thread-local function pointer table entry that `GL.createCapabilities()` populated
from `glfwGetProcAddress`:

```c
JNIEXPORT void JNICALL Java_org_lwjgl_opengl_GL11_glClear(JNIEnv *env, jclass clazz,
                                                          jint mask) {
    glClearPROC glClear = (glClearPROC)tlsGetFunction(38);
    glClear(mask);
}
```

Overloaded natives use signature suffixes, for example
`Java_org_lwjgl_opengl_GL20C_nglShaderSource__IIJJ`. So even the GL path depends on
`glfwGetProcAddress` returning usable native addresses and on `tlsGetFunction`
finding them.

### 2.4 The specific desktop-only assumptions

- `Library`/`SharedLibrary` use `dlopen`/`dlsym` (ELF).
- `JNI.invoke*` casts a `jlong` to a C function pointer.
- `MemoryUtil` relies on `Unsafe` addresses.
- Callbacks are native trampolines with function pointers.
- GLFW event callbacks are C function pointers, not Java objects.

None of these have a public CheerpJ equivalent.

---

## 3. WebGL2 is not OpenGL 3.2 core

Even with a perfect JNI bridge, Minecraft 1.20.1 assumes desktop GL 3.2. WebGL2 is
based on GLES 3.0. Missing or different behaviour includes:

- no `GL_QUADS`, `glPolygonMode`, `glClipPlane`, `glPointSize`, `glLineWidth > 1`;
- no `glMapBuffer`/`glMapBufferRange` (WebGL2 has `getBufferSubData`, not persistent
  mapping);
- no `glGetTexImage`, no `glDrawElementsBaseVertex`, no `glPrimitiveRestartIndex`;
- no `glBindFragDataLocation` (needs shader `layout(location = N)` rewriting);
- no `GL_TEXTURE_LOD_BIAS`, no `glProvokingVertex`;
- GLSL differences (`#version 150` → `300 es`, precision, `texture2D` → `texture`,
  `gl_FragColor`, `varying`, `noperspective`, etc.);
- WebGL2 cannot run Java's render thread concurrently with the main thread; every GL
  call is a JNI/JS boundary on one browser thread.

The shader patcher in `natives/shader_patch.js` handles the common 150 → 300 es
differences, but it is not a complete GL 3.2 → GLES 3.0 semantic translator.

---

## 4. What is in this repository

```text
index.html                     Requested CheerpJ 5.0 Minecraft bootstrap
demo.html                      Runnable WebGL2 + GLSL shim proof of concept
demo/webgl/Demo.java           Java harness that calls the JS natives
demo/webgl/Glfw.java           Direct-native GLFW facade
demo/webgl/Gl.java             Direct-native GL subset used by the demo
natives/lwjgl_glfw.js          GLFW/canvas/WebGL2 native methods
natives/lwjgl_opengl.js        GL 1.x–3.x subset bridge + shader patching
natives/shader_patch.js        GLSL 150 → GLSL ES 300 rewriter (Node-testable)
build.sh                       javac + JS syntax + shader tests + jar packaging
server.mjs                     Static server with HTTP Range support
test/shader_patch.test.mjs     Patcher regression tests
tools/make-classpath.mjs       Version JSON → /app/minecraft/classpath.json
minecraft/README.md            Where to put the (uncommitted) game files
forge-1/                       Pre-existing Forge 1.20.1 MDK (untouched; see §5)
```

### Run the proof of concept

```bash
./build.sh
node server.mjs            # http://localhost:8080/demo.html
```

`demo.html`:

1. starts CheerpJ 5.0 with `{ version: 17 }` (classic backend by default);
2. imports `natives/lwjgl_glfw.js` and `natives/lwjgl_opengl.js` and registers them
   with `cheerpjInit({ natives })`;
3. `webgl.Glfw.glfwInit()` creates/adopts the WebGL2 context on
   `<canvas id="canvas">`;
4. compiles a `#version 150` shader that the JS layer rewrites to `#version 300 es`
   with precision statements;
5. draws an animated triangle for 180 frames, prints `DEMO_OK`, and exits.

The natives are also exported as `Java_org_lwjgl_glfw_GLFW_*` /
`Java_org_lwjgl_opengl_GL11_*`, but stock LWJGL 3.3.1 cannot call those (see §2).

### Run the Minecraft bootstrap

```bash
./build.sh
node server.mjs
# put client.jar, libraries/, assets/, and the LWJGL jars under minecraft/
# open http://localhost:8080/
```

`index.html` uses the requested arguments
(`--version 1.20.1 --accessToken 0 --assetIndex 5 --userProperties {}`), drops the
inexpressible `-Xmx2048M`, loads the classpath from `classpath.json`/`classpath.txt`,
and surfaces the inevitable LWJGL failure in the status panel.

---

## 5. The realistic paths to boot Minecraft

### Option A — a CheerpJ WASM build of LWJGL 3 (the shortest *working* route)

Ask Leaning Technologies to compile LWJGL 3.3.1's native sources with their
WebAssembly toolchain, producing `liblwjgl.so`, `liblwjgl_glfw.so` and
`liblwjgl_opengl.so` for CheerpJ, plus a GLES/WebGL backend. This mirrors the
existing LWJGL 2 + gl4es package. It keeps stock Minecraft and stock LWJGL, but it
still has to bridge GL 3.2-core usage and cannot be done with public tools.

### Option B — use LWJGL 2 + gl4es with an older Minecraft

This is the only architecture with a public, working native build today. It runs
Minecraft 1.2.5 (Browsercraft). It does not run 1.20.1.

### Option C — shadow/facade JAR of `org.lwjgl.*` (large, but public)

Build a JAR earlier on the classpath that provides the same `org.lwjgl.*` FQCNs
Minecraft uses, but with direct `native` methods:

```java
package org.lwjgl.glfw;

public final class GLFW {
    public static native boolean glfwInit();
    public static native void    glfwWindowHint(int hint, int value);
    public static native int     glfwCreateWindow(int w, int h, String title,
                                                  int monitor, int share);
    public static native void    glfwMakeContextCurrent(int window);
    public static native void    glfwSwapBuffers(int window);
    public static native void    glfwPollEvents();
    // ...constants...
}
```

and direct GL natives implemented by `natives/lwjgl_opengl.js`:

```java
package org.lwjgl.opengl;

public final class GL11 {
    public static native void glClear(int mask);
    public static native void glClearColor(float r, float g, float b, float a);
    // ...
}
```

This avoids `Library`, `SharedLibrary`, `JNI.invoke*`, `tlsGetFunction` and native
function pointers. It is a substantial surface (GL11/13/14/15/20/21/30/31/32/33,
GLFW window/input/monitor, callbacks, `MemoryUtil`), so generate it from LWJGL's
source. Pass arrays, not `long` addresses: CheerpJ maps `int[]`/`float[]`/`byte[]`
to typed arrays by reference. Pass Java callback objects instead of C trampolines.

### Option D — patch LWJGL itself

Replace `GLFW.Functions`/`JNI` with JS-backed direct natives in a patched
`lwjgl.jar`. Less code than a full facade, harder to maintain and license-audit.

### Option E — Forge 1.20.1 (`forge-1/`)

`forge-1/` is the stock **Forge 1.20.1 MDK** (`examplemod`), not an installation:
it contains only `build.gradle`, the Gradle wrapper, and the Example Mod sources.
It has never been built (no `run/`, no `.gradle/`), and it contains no
`client.jar`, Forge binaries, libraries, or assets.

Building or running it (`./gradlew build`, `./gradlew runClient`) would download
Minecraft, Forge, and mappings, but launching the result in a browser runs into a
second, independent wall on top of §2:

- Installed Forge 47.x is launched through `bootstraplauncher` with a **JVM
  module path** (`-p`, `--add-modules ALL-MODULE-PATH`), `--add-opens`, and
  `-DlegacyClassPath=...`. `cheerpjRunMain` cannot pass JVM launch flags;
  `cheerpjInit({ javaProperties })` only sets `-D` properties.
- Forge then runs ModLauncher, SecureJarHandler, Mixin/ASM bytecode transforms,
  and its event bus. That layer leans on reflection, `Unsafe`, and classloader
  tricks that CheerpJ supports only partially.
- Nothing in Forge replaces LWJGL 3 or adds OpenGL 3.2 to WebGL2. Mixin can edit
  Minecraft classes, but it cannot turn `org.lwjgl.*` calls into WebGL2 calls
  because the native symbol tables are resolved before mods run.

So Forge does not make 1.20.1 more portable; it adds a launcher/mixin layer on top
of the same GL and LWJGL problems. A practical Forge route would first need the
Option A or C work, then a custom CheerpJ entrypoint that reproduces Forge's
launch arguments. The MDK *is* useful as a test harness once a renderer facade
exists: a mod can log GL strings and exercise registration, world load, and
rendering on the real Forge lifecycle.

### Realistic milestones

1. **Done here:** CheerpJ runs Java 17, calls JS natives, owns a WebGL2 canvas,
   patches a desktop shader, and draws.
2. GLFW facade: window, hints, context, swap, poll, framebuffer size, input events.
3. GL facade: buffers, VAOs, textures, shaders, FBOs, uniforms, draw calls, state.
4. Boot Minecraft to the main menu with no world (this is where GL 3.2 gaps and
   `MemoryUtil` usage surface).
5. World render. Expect missing features, shader failures, and low frame rates.
6. Audio (`lwjgl-openal`), STB image decoding, tinyfd, and assets.

Do not promise a playable port before step 4 is measured. Java-in-JS + a per-call
JNI bridge + single-threaded GL is orders of magnitude slower than desktop LWJGL.

---

## 6. Why there are no `.c` files or `emcc` commands here

Because they would be dead code. An Emscripten `SIDE_MODULE` cannot be linked into
CheerpJ's Cheerp-built runtime, and `emscripten_webgl_get_proc_address` does not
exist there. Generating `liblwjgl_glfw.so` with `-sFULL_ES3=1 -sSIDE_MODULE=1`
would produce a file CheerpJ cannot open.

What *does* load is a CheerpJ-ABI WebAssembly module, as published in
`cheerpj-wasm-libs`. If you want the C version for a **different** host (a custom
Emscripten-hosted JVM, a WASI runtime, or a licensed CheerpJ native toolchain), say
so and it can be generated against that host's ABI.

---

## 7. Legal / practical notes

- Minecraft's client JAR and assets are not redistributable. The bootstrap assumes
  you provide them locally and comply with Mojang's EULA.
- CheerpJ production deployment has licensing terms; check
  <https://cheerpj.com/licensing/>.
- `-Xmx2048M` has no CheerpJ equivalent. Java objects are browser-managed; the page
  cannot reserve a 2 GB Java heap. The bootstrap drops JVM heap flags.
- Serve over HTTP(S), not `file://`, and use a server with HTTP Range support
  (`server.mjs` does). JavaScript native-library files must also be served with
  `Range` support; `server.mjs` handles both.
