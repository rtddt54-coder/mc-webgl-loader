package org.lwjgl.glfw;
public abstract class GLFWCursorPosCallback implements GLFWCursorPosCallbackI, AutoCloseable {
  public static GLFWCursorPosCallback create(GLFWCursorPosCallbackI cb) { return new GLFWCursorPosCallback() { public void invoke(long window, double xpos, double ypos) { cb.invoke(window, xpos, ypos); } }; }
  public void free() {} public void close() {} 
}
