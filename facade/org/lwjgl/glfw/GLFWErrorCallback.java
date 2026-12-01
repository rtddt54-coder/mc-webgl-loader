package org.lwjgl.glfw;
public abstract class GLFWErrorCallback implements GLFWErrorCallbackI, AutoCloseable {
  public static GLFWErrorCallback create(GLFWErrorCallbackI cb) { return new GLFWErrorCallback() { public void invoke(int error, long description) { cb.invoke(error, description); } }; }
  public void free() {} public void close() {} 
}
