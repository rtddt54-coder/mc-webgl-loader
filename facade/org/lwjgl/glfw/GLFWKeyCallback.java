package org.lwjgl.glfw;
public abstract class GLFWKeyCallback implements GLFWKeyCallbackI, AutoCloseable {
  public static GLFWKeyCallback create(GLFWKeyCallbackI cb) { return new GLFWKeyCallback() { public void invoke(long window, int key, int scancode, int action, int mods) { cb.invoke(window, key, scancode, action, mods); } }; }
  public void free() {} public void close() {} 
}
