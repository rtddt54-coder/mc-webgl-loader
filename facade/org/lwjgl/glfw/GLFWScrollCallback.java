package org.lwjgl.glfw;
public abstract class GLFWScrollCallback implements GLFWScrollCallbackI, AutoCloseable {
  public static GLFWScrollCallback create(GLFWScrollCallbackI cb) { return new GLFWScrollCallback() { public void invoke(long window, double xoffset, double yoffset) { cb.invoke(window, xoffset, yoffset); } }; }
  public void free() {} public void close() {} 
}
