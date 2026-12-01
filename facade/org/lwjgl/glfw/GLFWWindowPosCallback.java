package org.lwjgl.glfw;
public abstract class GLFWWindowPosCallback implements GLFWWindowPosCallbackI, AutoCloseable {
  public static GLFWWindowPosCallback create(GLFWWindowPosCallbackI cb) { return new GLFWWindowPosCallback() { public void invoke(long window, int xpos, int ypos) { cb.invoke(window, xpos, ypos); } }; }
  public void free() {} public void close() {} 
}
