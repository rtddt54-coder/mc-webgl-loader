# Minecraft files go here (not committed)

`index.html` reads the game from `/app/minecraft/` when the server root is this
repository. Create this layout yourself from a Minecraft 1.20.1 installation:

```text
minecraft/
  client.jar                 1.20.1 client jar (versions/1.20.1/1.20.1.jar)
  libraries/                 libraries/<maven path>.jar from the version JSON
  assets/                    assets/<hash-prefix>/<hash> plus indexes/5.json
  classpath.json             generated below
```

The client jar, assets and libraries are Mojang's copyrighted files. They are
not included here and must not be redistributed; use your own installation and
comply with the Minecraft EULA.

## Generate classpath.json

Use the version JSON that your launcher already downloaded:

```bash
node tools/make-classpath.mjs \
  ~/.minecraft/versions/1.20.1/1.20.1.json \
  minecraft/classpath.json
```

The script keeps the client jar first and rewrites every library artifact path
to `/app/minecraft/libraries/...`. Natives are skipped because the browser build
replaces them with the JavaScript libraries in `../natives/`.

`index.html` also accepts `classpath.txt` (one entry per line, `#` comments) if
you prefer to write it by hand.

## Important

This bootstrap is included because it is the correct CheerpJ 5.0 launch code,
not because stock Minecraft 1.20.1 can boot with it. LWJGL 3.3.1 resolves
`glfwInit`, `glClear` and friends as **C function pointers** through
`apiGetFunctionAddress` and `org.lwjgl.system.JNI`, and calls them from native
code. CheerpJ JavaScript native libraries expose Java methods, not C symbol
addresses, so `org.lwjgl.glfw.GLFW` fails during class initialisation before a
window exists. See `../README.md` for the full explanation and the facade
approach that can work.

The working proof of concept is `demo.html`; it bypasses LWJGL's Java classes
and calls the same WebGL2 bridge directly.
