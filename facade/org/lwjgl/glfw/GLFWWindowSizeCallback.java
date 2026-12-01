package org.lwjgl.glfw;
public abstract class GLFWWindowSizeCallback implements GLFWWindowSizeCallbackI, AutoCloseable {
  public static GLFWWindowSizeCallback create(GLFWWindowSizeCallbackI cb) { return new GLFWWindowSizeCallback() { public void invoke(long window, int width, int height) { cb.invoke(window, width, height); } }; }
  public void free() {} public void close() {} 
}
