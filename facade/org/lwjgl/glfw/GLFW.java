package org.lwjgl.glfw;
import java.nio.ByteBuffer;
import java.nio.charset.StandardCharsets;
import org.lwjgl.PointerBuffer;

public final class GLFW {
    public static final int GLFW_FOCUSED = 0x20001, GLFW_ICONIFIED = 0x20002, GLFW_RESIZABLE = 0x20003,
        GLFW_VISIBLE = 0x20004, GLFW_DECORATED = 0x20005, GLFW_AUTO_ICONIFY = 0x20006,
        GLFW_FLOATING = 0x20007, GLFW_MAXIMIZED = 0x20008, GLFW_CENTER_CURSOR = 0x20009,
        GLFW_TRANSPARENT_FRAMEBUFFER = 0x2000A, GLFW_HOVERED = 0x2000B, GLFW_FOCUS_ON_SHOW = 0x2000C,
        GLFW_CLIENT_API = 0x22001, GLFW_CONTEXT_VERSION_MAJOR = 0x22002, GLFW_CONTEXT_VERSION_MINOR = 0x22003,
        GLFW_OPENGL_FORWARD_COMPAT = 0x22006, GLFW_OPENGL_DEBUG_CONTEXT = 0x22007, GLFW_OPENGL_PROFILE = 0x22008,
        GLFW_OPENGL_API = 0x30001, GLFW_OPENGL_CORE_PROFILE = 0x32001, GLFW_CURSOR = 0x33001,
        GLFW_CURSOR_NORMAL = 0x34001, GLFW_CURSOR_HIDDEN = 0x34002, GLFW_CURSOR_DISABLED = 0x34003,
        GLFW_PRESS = 1, GLFW_RELEASE = 0, GLFW_REPEAT = 2, GLFW_TRUE = 1, GLFW_FALSE = 0,
        GLFW_DONT_CARE = -1, GLFW_CONNECTED = 0x40001, GLFW_DISCONNECTED = 0x40002;

    public static native boolean glfwInit();
    public static native void glfwTerminate();
    public static native void glfwDefaultWindowHints();
    public static native void glfwWindowHint(int h, int v);
    public static native long glfwCreateWindow(int w, int h, CharSequence t, long m, long s);
    public static native void glfwDestroyWindow(long w);
    public static native void glfwMakeContextCurrent(long w);
    public static native long glfwGetCurrentContext();
    public static native void glfwSwapBuffers(long w);
    public static void glfwSwapInterval(int i) {}
    public static native void glfwPollEvents();
    public static native void glfwWaitEvents();
    public static native void glfwWaitEventsTimeout(double t);
    public static native long glfwGetProcAddress(CharSequence p);
    public static native void glfwGetFramebufferSize(long w, int[] width, int[] height);
    public static native void glfwGetWindowSize(long w, int[] width, int[] height);
    public static native void glfwSetWindowSize(long w, int width, int height);
    public static native void glfwGetWindowPos(long w, int[] x, int[] y);
    public static native void glfwSetWindowPos(long w, int x, int y);
    public static native void glfwSetWindowTitle(long w, CharSequence t);
    public static void glfwSetWindowIcon(long w, GLFWImage.Buffer i) {}
    public static native void glfwShowWindow(long w);
    public static native void glfwHideWindow(long w);
    public static native void glfwFocusWindow(long w);
    public static native void glfwSetWindowShouldClose(long w, boolean v);
    public static native boolean glfwWindowShouldClose(long w);
    public static native int glfwGetWindowAttrib(long w, int a);
    public static native void glfwSetWindowAttrib(long w, int a, int v);
    public static native double glfwGetTime();
    public static native void glfwSetTime(double t);
    public static native int glfwGetKey(long w, int k);
    public static native String glfwGetKeyName(int k, int s);
    public static native int glfwGetMouseButton(long w, int b);
    public static native void glfwGetCursorPos(long w, double[] x, double[] y);
    public static native void glfwSetCursorPos(long w, double x, double y);
    public static native void glfwSetInputMode(long w, int m, int v);
    public static native int glfwGetInputMode(long w, int m);
    public static native boolean glfwRawMouseMotionSupported();
    public static native void glfwSetClipboardString(long w, CharSequence s);
    public static void glfwSetClipboardString(long w, ByteBuffer s) {
        if (s != null) { byte[] b = new byte[s.remaining()]; s.duplicate().get(b); glfwSetClipboardString(w, new String(b, StandardCharsets.UTF_8)); }
    }
    public static native String glfwGetClipboardString(long w);
    public static int glfwGetError(PointerBuffer d) { return 0; }
    public static native long glfwGetPrimaryMonitor();
    public static PointerBuffer glfwGetMonitors() { PointerBuffer p = PointerBuffer.allocateDirect(1); p.put(0, 1L); return p; }
    public static native void glfwGetMonitorPos(long m, int[] x, int[] y);
    public static native long glfwGetWindowMonitor(long w);
    public static native void glfwSetWindowMonitor(long w, long m, int x, int y, int wi, int h, int r);
    public static GLFWVidMode glfwGetVideoMode(long m) { return new GLFWVidMode(1280, 720, 8, 8, 8, 60); }
    public static GLFWVidMode.Buffer glfwGetVideoModes(long m) { return new GLFWVidMode.Buffer(glfwGetVideoMode(m)); }
    public static native void glfwSetErrorCallback(GLFWErrorCallbackI cb);
    public static GLFWErrorCallback glfwSetErrorCallback(GLFWErrorCallback cb) { glfwSetErrorCallback((GLFWErrorCallbackI) cb); return null; }
    public static native GLFWFramebufferSizeCallback glfwSetFramebufferSizeCallback(long w, GLFWFramebufferSizeCallbackI cb);
    public static native GLFWWindowSizeCallback glfwSetWindowSizeCallback(long w, GLFWWindowSizeCallbackI cb);
    public static native GLFWWindowPosCallback glfwSetWindowPosCallback(long w, GLFWWindowPosCallbackI cb);
    public static native GLFWWindowFocusCallback glfwSetWindowFocusCallback(long w, GLFWWindowFocusCallbackI cb);
    public static native GLFWCursorEnterCallback glfwSetCursorEnterCallback(long w, GLFWCursorEnterCallbackI cb);
    public static native GLFWCursorPosCallback glfwSetCursorPosCallback(long w, GLFWCursorPosCallbackI cb);
    public static native GLFWMouseButtonCallback glfwSetMouseButtonCallback(long w, GLFWMouseButtonCallbackI cb);
    public static native GLFWScrollCallback glfwSetScrollCallback(long w, GLFWScrollCallbackI cb);
    public static native GLFWKeyCallback glfwSetKeyCallback(long w, GLFWKeyCallbackI cb);
    public static native GLFWCharModsCallback glfwSetCharModsCallback(long w, GLFWCharModsCallbackI cb);
    public static native GLFWDropCallback glfwSetDropCallback(long w, GLFWDropCallbackI cb);
    public static native GLFWMonitorCallback glfwSetMonitorCallback(GLFWMonitorCallbackI cb);
}
