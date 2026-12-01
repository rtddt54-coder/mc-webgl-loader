package org.lwjgl.glfw;
public abstract class GLFWDropCallback implements GLFWDropCallbackI, AutoCloseable {
  public static GLFWDropCallback create(GLFWDropCallbackI cb) { return new GLFWDropCallback() { public void invoke(long window, int count, long names) { cb.invoke(window, count, names); } }; }
  public void free() {} public void close() {} public static String getName(long n, int i) { return ""; }
}
