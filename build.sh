#!/usr/bin/env bash
#
# Build the CheerpJ WebGL2 demo.
#
# There is deliberately no emcc step here: CheerpJ 5.0 loads JavaScript native
# libraries, not Emscripten SIDE_MODULE .so files. See README.md, section 1.
#
set -euo pipefail

cd "$(dirname "$0")"

JAVAC="${JAVAC:-javac}"
JAR="${JAR:-jar}"
NODE="${NODE:-node}"

if ! command -v "$JAVAC" >/dev/null 2>&1; then
  echo "error: javac not found (install a JDK 17+)" >&2
  exit 1
fi
if ! command -v "$NODE" >/dev/null 2>&1; then
  echo "error: node not found (needed for the module checks and tests)" >&2
  exit 1
fi

rm -rf build
mkdir -p build/classes

echo "==> compiling demo Java sources"
JAVA_SOURCES=()
while IFS= read -r file; do
  JAVA_SOURCES+=("$file")
done < <(find demo -name '*.java' -type f | sort)
if [ "${#JAVA_SOURCES[@]}" -eq 0 ]; then
  echo "error: no Java sources under demo/" >&2
  exit 1
fi
"$JAVAC" -encoding UTF-8 --release 17 -Xlint:all -d build/classes "${JAVA_SOURCES[@]}"

echo "==> checking native ES modules"
for file in natives/*.js tools/*.mjs test/*.mjs server.mjs; do
  [ -e "$file" ] || continue
  "$NODE" --check "$file"
done

echo "==> running shader patcher tests"
"$NODE" --test test/

echo "==> packaging build/demo.jar"
"$JAR" --create --file build/demo.jar --main-class webgl.Demo -C build/classes .

cat <<'EOF'

Build complete.

  ./build.sh          compile + test (done)
  node server.mjs     serve this directory on http://localhost:8080
  http://localhost:8080/demo.html     working CheerpJ + WebGL2 demo
  http://localhost:8080/index.html    Minecraft 1.20.1 bootstrap

The demo needs a browser with WebGL2 and, for wasmGC, Chrome/Edge 137+,
Firefox 153+ or Safari 27+.
EOF
