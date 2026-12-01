package org.lwjgl.glfw;
public abstract class GLFWFramebufferSizeCallback implements GLFWFramebufferSizeCallbackI, AutoCloseable {
  public static GLFWFramebufferSizeCallback create(GLFWFramebufferSizeCallbackI cb) { return new GLFWFramebufferSizeCallback() { public void invoke(long window, int width, int height) { cb.invoke(window, width, height); } }; }
  public void free() {} public void close() {} 
}
