package org.lwjgl.glfw;
public abstract class GLFWCursorEnterCallback implements GLFWCursorEnterCallbackI, AutoCloseable {
  public static GLFWCursorEnterCallback create(GLFWCursorEnterCallbackI cb) { return new GLFWCursorEnterCallback() { public void invoke(long window, boolean entered) { cb.invoke(window, entered); } }; }
  public void free() {} public void close() {} 
}
