package org.lwjgl.glfw;
public abstract class GLFWMonitorCallback implements GLFWMonitorCallbackI, AutoCloseable {
  public static GLFWMonitorCallback create(GLFWMonitorCallbackI cb) { return new GLFWMonitorCallback() { public void invoke(long monitor, int event) { cb.invoke(monitor, event); } }; }
  public void free() {} public void close() {} 
}
