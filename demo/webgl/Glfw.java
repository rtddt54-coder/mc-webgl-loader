package webgl;

/**
 * Direct-native GLFW facade for CheerpJ.
 *
 * Stock LWJGL 3.3.1 does not declare native methods for glfwInit() and
 * friends: it resolves C function pointers with apiGetFunctionAddress and calls
 * them through org.lwjgl.system.JNI. A CheerpJ JavaScript native library
 * exposes Java methods, not C symbols, so that layer cannot be satisfied. This
 * class is the supported shape: plain native methods implemented in
 * natives/lwjgl_glfw.js.
 *
 * The implementations are registered with cheerpjInit({ natives }) rather
 * than System.loadLibrary. Both use the same Java_<class>_<method> naming;
 * passing them up front also avoids the browser having to resolve a .js
 * "library" through the virtual filesystem.
 *
 * Window and monitor handles are ints here rather than the desktop's long
 * pointers, because there are no real pointers in the browser.
 */
public final class Glfw {
    private Glfw() {
    }

    // Window hints (GLFW 3.3 values).
    public static final int CONTEXT_VERSION_MAJOR = 0x00022002;
    public static final int CONTEXT_VERSION_MINOR = 0x00022003;
    public static final int OPENGL_PROFILE = 0x00022008;
    public static final int OPENGL_CORE_PROFILE = 0x00032001;
    public static final int VISIBLE = 0x00020004;
    public static final int RESIZABLE = 0x00020003;
    public static final int SAMPLES = 0x0002100D;
    public static final int DEPTH_BITS = 0x00021005;
    public static final int STENCIL_BITS = 0x00021006;

    public static final int CURSOR = 0x00033001;
    public static final int CURSOR_NORMAL = 0x00034001;
    public static final int CURSOR_HIDDEN = 0x00034002;
    public static final int CURSOR_DISABLED = 0x00034003;

    public static native boolean glfwInit();

    public static native void glfwWindowHint(int hint, int value);

    public static native int glfwCreateWindow(
            int width, int height, String title, int monitor, int share);

    public static native void glfwDestroyWindow(int window);

    public static native void glfwMakeContextCurrent(int window);

    public static native void glfwSwapBuffers(int window);

    /**
     * In this bridge the JS implementation awaits the next animation frame, so
     * Java gets real frame pacing instead of a busy loop.
     */
    public static native void glfwPollEvents();

    public static native boolean glfwWindowShouldClose(int window);

    public static native void glfwSetWindowShouldClose(int window, boolean value);

    public static native void glfwGetFramebufferSize(int window, int[] width, int[] height);

    public static native void glfwGetWindowSize(int window, int[] width, int[] height);

    public static native void glfwSetWindowTitle(int window, String title);

    public static native double glfwGetTime();

    public static native void glfwTerminate();
}
