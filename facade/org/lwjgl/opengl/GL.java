package org.lwjgl.opengl;

public final class GL {
    private static GLCapabilities caps;
    public static GLCapabilities createCapabilities() {
        if (caps == null) caps = new GLCapabilities();
        return caps;
    }
    public static GLCapabilities getCapabilities() { return createCapabilities(); }
    public static void setCapabilities(GLCapabilities c) { caps = c; }
}
