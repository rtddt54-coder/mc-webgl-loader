package webgl;

/**
 * Proof of concept for the supported CheerpJ 5.0 extension path:
 *
 *   Java -> CheerpJ JS native library -> WebGL2
 *
 * The desktop shaders below are GLSL 1.50 ("#version 150"), exactly like
 * Minecraft 1.20.1's core shaders. natives/lwjgl_opengl.js rewrites them to
 * "#version 300 es", injects precision qualifiers, and then hands them to
 * WebGL2.
 *
 * Run with demo.html after ./build.sh.
 */
public final class Demo {
    private Demo() {
    }

    private static final String VERTEX_SHADER = """
            #version 150
            in vec3 aPosition;
            in vec3 aColor;
            out vec3 vColor;
            uniform float uPulse;

            void main() {
                vColor = aColor * uPulse;
                gl_Position = vec4(aPosition, 1.0);
            }
            """;

    private static final String FRAGMENT_SHADER = """
            #version 150
            in vec3 vColor;
            out vec4 fragColor;

            void main() {
                fragColor = vec4(vColor, 1.0);
            }
            """;

    // Interleaved position + colour: 3 vertices, 6 floats each.
    private static final float[] VERTICES = {
        // x      y      z      r     g     b
         0.0f,  0.6f, 0.0f,  1.0f, 0.2f, 0.2f,
        -0.6f, -0.4f, 0.0f,  0.2f, 1.0f, 0.3f,
         0.6f, -0.4f, 0.0f,  0.2f, 0.4f, 1.0f,
    };

    public static void main(String[] args) throws Exception {
        System.out.println("[demo] starting CheerpJ WebGL2 demo");

        if (!Glfw.glfwInit()) {
            throw new IllegalStateException("glfwInit() failed");
        }

        Glfw.glfwWindowHint(Glfw.CONTEXT_VERSION_MAJOR, 3);
        Glfw.glfwWindowHint(Glfw.CONTEXT_VERSION_MINOR, 3);
        Glfw.glfwWindowHint(Glfw.OPENGL_PROFILE, Glfw.OPENGL_CORE_PROFILE);

        int window = Glfw.glfwCreateWindow(854, 480, "CheerpJ + WebGL2", 0, 0);
        if (window == 0) {
            throw new IllegalStateException("glfwCreateWindow() failed");
        }
        Glfw.glfwMakeContextCurrent(window);

        int[] framebufferWidth = new int[1];
        int[] framebufferHeight = new int[1];
        Glfw.glfwGetFramebufferSize(window, framebufferWidth, framebufferHeight);

        System.out.println("[demo] GL_VERSION   = " + Gl.glGetString(Gl.VERSION));
        System.out.println("[demo] GL_RENDERER  = " + Gl.glGetString(Gl.RENDERER));
        System.out.println("[demo] GLSL_VERSION = "
                + Gl.glGetString(Gl.SHADING_LANGUAGE_VERSION));
        System.out.println("[demo] framebuffer  = "
                + framebufferWidth[0] + "x" + framebufferHeight[0]);

        System.out.println("[demo] step: fixed state");
        Gl.glViewport(0, 0, framebufferWidth[0], framebufferHeight[0]);
        Gl.glEnable(Gl.DEPTH_TEST);
        Gl.glDepthFunc(Gl.LEQUAL);
        Gl.glEnable(Gl.CULL_FACE);
        Gl.glCullFace(Gl.BACK);
        Gl.glFrontFace(Gl.CCW);

        System.out.println("[demo] step: compile shaders");
        int vertexShader = compileShader(Gl.VERTEX_SHADER, VERTEX_SHADER);
        int fragmentShader = compileShader(Gl.FRAGMENT_SHADER, FRAGMENT_SHADER);

        System.out.println("[demo] step: link program");
        int program = Gl.glCreateProgram();
        if (program == 0) {
            throw new IllegalStateException("glCreateProgram() returned 0");
        }
        Gl.glAttachShader(program, vertexShader);
        Gl.glAttachShader(program, fragmentShader);
        Gl.glLinkProgram(program);
        if (Gl.glGetProgramiv(program, Gl.LINK_STATUS) == 0) {
            throw new IllegalStateException(
                    "program link failed:\n" + Gl.glGetProgramInfoLog(program));
        }

        System.out.println("[demo] step: locations");
        int pulseLocation = Gl.glGetUniformLocation(program, "uPulse");
        int positionLocation = Gl.glGetAttribLocation(program, "aPosition");
        int colorLocation = Gl.glGetAttribLocation(program, "aColor");

        if (positionLocation < 0 || colorLocation < 0) {
            throw new IllegalStateException(
                    "attribute location missing: position=" + positionLocation
                            + " colour=" + colorLocation);
        }

        System.out.println("[demo] step: buffers");
        int[] vertexArrays = new int[1];
        Gl.glGenVertexArrays(1, vertexArrays);
        Gl.glBindVertexArray(vertexArrays[0]);

        int[] buffers = new int[1];
        Gl.glGenBuffers(1, buffers);
        Gl.glBindBuffer(Gl.ARRAY_BUFFER, buffers[0]);
        Gl.glBufferData(Gl.ARRAY_BUFFER, VERTICES, Gl.STATIC_DRAW);

        final int stride = 6 * Float.BYTES;

        System.out.println("[demo] step: vertex attributes");
        Gl.glEnableVertexAttribArray(positionLocation);
        Gl.glVertexAttribPointer(
                positionLocation, 3, Gl.FLOAT, false, stride, 0);

        Gl.glEnableVertexAttribArray(colorLocation);
        Gl.glVertexAttribPointer(
                colorLocation, 3, Gl.FLOAT, false, stride, 3 * Float.BYTES);

        Gl.glUseProgram(program);
        Gl.glUniform1f(pulseLocation, 1.0f);

        int error = Gl.glGetError();
        if (error != 0) {
            throw new IllegalStateException("GL error after setup: 0x"
                    + Integer.toHexString(error));
        }

        int frames = 0;
        while (frames < 180 && !Glfw.glfwWindowShouldClose(window)) {
            float pulse = 0.65f + 0.35f * (float) Math.sin(frames * 0.06);

            Gl.glClearColor(0.05f, 0.05f, 0.08f, 1.0f);
            Gl.glClear(Gl.COLOR_BUFFER_BIT | Gl.DEPTH_BUFFER_BIT);

            Gl.glUseProgram(program);
            Gl.glUniform1f(pulseLocation, pulse);
            Gl.glBindVertexArray(vertexArrays[0]);
            Gl.glDrawArrays(Gl.TRIANGLES, 0, 3);

            Glfw.glfwSwapBuffers(window);
            Glfw.glfwPollEvents();
            frames++;
        }

        error = Gl.glGetError();
        if (error != 0) {
            throw new IllegalStateException("GL error after draw: 0x"
                    + Integer.toHexString(error));
        }

        System.out.println("[demo] rendered " + frames + " frames");
        System.out.println("[demo] DEMO_OK");

        Gl.glDeleteProgram(program);
        Gl.glDeleteBuffers(1, buffers);
        Gl.glDeleteVertexArrays(1, vertexArrays);
        Glfw.glfwTerminate();
    }

    private static int compileShader(int type, String source) {
        int shader = Gl.glCreateShader(type);
        if (shader == 0) {
            throw new IllegalStateException("glCreateShader() returned 0");
        }

        Gl.glShaderSource(shader, source);
        Gl.glCompileShader(shader);

        if (Gl.glGetShaderiv(shader, Gl.COMPILE_STATUS) == 0) {
            throw new IllegalStateException(
                    "shader compile failed:\n" + Gl.glGetShaderInfoLog(shader)
                            + "\n--- source ---\n" + source);
        }
        return shader;
    }
}
