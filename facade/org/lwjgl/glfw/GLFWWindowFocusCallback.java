package org.lwjgl.glfw;
public abstract class GLFWWindowFocusCallback implements GLFWWindowFocusCallbackI, AutoCloseable {
  public static GLFWWindowFocusCallback create(GLFWWindowFocusCallbackI cb) { return new GLFWWindowFocusCallback() { public void invoke(long window, boolean focused) { cb.invoke(window, focused); } }; }
  public void free() {} public void close() {} 
}
