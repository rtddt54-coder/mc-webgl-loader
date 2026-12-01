package org.lwjgl.glfw;
public abstract class GLFWMouseButtonCallback implements GLFWMouseButtonCallbackI, AutoCloseable {
  public static GLFWMouseButtonCallback create(GLFWMouseButtonCallbackI cb) { return new GLFWMouseButtonCallback() { public void invoke(long window, int button, int action, int mods) { cb.invoke(window, button, action, mods); } }; }
  public void free() {} public void close() {} 
}
