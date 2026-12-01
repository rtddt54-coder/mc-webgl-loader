package org.lwjgl.glfw;
public abstract class GLFWCharModsCallback implements GLFWCharModsCallbackI, AutoCloseable {
  public static GLFWCharModsCallback create(GLFWCharModsCallbackI cb) { return new GLFWCharModsCallback() { public void invoke(long window, int codepoint, int mods) { cb.invoke(window, codepoint, mods); } }; }
  public void free() {} public void close() {} 
}
