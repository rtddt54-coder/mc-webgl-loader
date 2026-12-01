package webgl;

/**
 * Direct-native OpenGL facade for CheerpJ.
 *
 * Every method maps to a WebGL2 call in natives/lwjgl_opengl.js. Array
 * parameters are Java arrays: CheerpJ passes int[]/float[]/byte[] to
 * JavaScript as Int32Array/Float32Array/Int8Array by reference, so no
 * Unsafe or raw-pointer allocation is involved.
 *
 * This is deliberately a small, readable subset (enough to compile and draw),
 * not a drop-in replacement for org.lwjgl.opengl.GL11-GL33. See README.md.
 */
public final class Gl {
    private Gl() {
    }

    // Implementations are registered with cheerpjInit({ natives }) by
    // demo.html, so no System.loadLibrary call is needed. See Glfw.java.

    // Clear masks
    public static final int DEPTH_BUFFER_BIT = 0x00000100;
    public static final int STENCIL_BUFFER_BIT = 0x00000400;
    public static final int COLOR_BUFFER_BIT = 0x00004000;

    // Primitives
    public static final int POINTS = 0x0000;
    public static final int LINES = 0x0001;
    public static final int TRIANGLES = 0x0004;

    // Buffers
    public static final int ARRAY_BUFFER = 0x8892;
    public static final int ELEMENT_ARRAY_BUFFER = 0x8893;
    public static final int STATIC_DRAW = 0x88E4;
    public static final int DYNAMIC_DRAW = 0x88E8;
    public static final int STREAM_DRAW = 0x88E0;

    // Types
    public static final int BYTE = 0x1400;
    public static final int UNSIGNED_BYTE = 0x1401;
    public static final int SHORT = 0x1402;
    public static final int UNSIGNED_SHORT = 0x1403;
    public static final int INT = 0x1404;
    public static final int UNSIGNED_INT = 0x1405;
    public static final int FLOAT = 0x1406;

    // State
    public static final int DEPTH_TEST = 0x0B71;
    public static final int CULL_FACE = 0x0B44;
    public static final int BLEND = 0x0BE2;
    public static final int LEQUAL = 0x0203;
    public static final int BACK = 0x0405;
    public static final int CCW = 0x0901;

    // Shaders and programs
    public static final int FRAGMENT_SHADER = 0x8B30;
    public static final int VERTEX_SHADER = 0x8B31;
    public static final int COMPILE_STATUS = 0x8B81;
    public static final int LINK_STATUS = 0x8B82;

    // Strings
    public static final int VENDOR = 0x1F00;
    public static final int RENDERER = 0x1F01;
    public static final int VERSION = 0x1F02;
    public static final int SHADING_LANGUAGE_VERSION = 0x8B8C;
    public static final int EXTENSIONS = 0x1F03;

    public static native void glClearColor(float red, float green, float blue, float alpha);

    public static native void glClear(int mask);

    public static native void glViewport(int x, int y, int width, int height);

    public static native void glEnable(int cap);

    public static native void glDisable(int cap);

    public static native void glDepthFunc(int func);

    public static native void glCullFace(int mode);

    public static native void glFrontFace(int mode);

    public static native int glGetError();

    public static native String glGetString(int name);

    public static native int glCreateShader(int type);

    public static native void glShaderSource(int shader, String source);

    public static native void glCompileShader(int shader);

    public static native int glGetShaderiv(int shader, int pname);

    public static native String glGetShaderInfoLog(int shader);

    public static native void glDeleteShader(int shader);

    public static native int glCreateProgram();

    public static native void glAttachShader(int program, int shader);

    public static native void glLinkProgram(int program);

    public static native int glGetProgramiv(int program, int pname);

    public static native String glGetProgramInfoLog(int program);

    public static native void glUseProgram(int program);

    public static native void glDeleteProgram(int program);

    public static native void glGenVertexArrays(int count, int[] arrays);

    public static native void glBindVertexArray(int array);

    public static native void glDeleteVertexArrays(int count, int[] arrays);

    public static native void glGenBuffers(int count, int[] buffers);

    public static native void glBindBuffer(int target, int buffer);

    public static native void glBufferData(int target, float[] data, int usage);

    public static native void glBufferSubData(int target, int offset, float[] data);

    public static native void glDeleteBuffers(int count, int[] buffers);

    public static native void glEnableVertexAttribArray(int index);

    public static native void glDisableVertexAttribArray(int index);

    public static native void glVertexAttribPointer(
            int index, int size, int type, boolean normalized, int stride, int pointer);

    public static native int glGetAttribLocation(int program, String name);

    public static native int glGetUniformLocation(int program, String name);

    public static native void glUniform1f(int location, float value);

    public static native void glUniform2f(int location, float x, float y);

    public static native void glUniform3f(int location, float x, float y, float z);

    public static native void glUniform4f(int location, float x, float y, float z, float w);

    public static native void glUniformMatrix4fv(int location, boolean transpose, float[] value);

    public static native void glDrawArrays(int mode, int first, int count);

    public static native void glFinish();

    public static native void glFlush();
}
