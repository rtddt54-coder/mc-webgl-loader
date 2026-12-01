package org.lwjgl.glfw;
import org.lwjgl.system.CustomBuffer;
public class GLFWVidMode {
    private final int w, h, r, g, b, hz;
    public GLFWVidMode(int w, int h, int r, int g, int b, int hz) { this.w = w; this.h = h; this.r = r; this.g = g; this.b = b; this.hz = hz; }
    public int width() { return w; }
    public int height() { return h; }
    public int redBits() { return r; }
    public int greenBits() { return g; }
    public int blueBits() { return b; }
    public int refreshRate() { return hz; }
    public static class Buffer extends CustomBuffer<Buffer> {
        private final GLFWVidMode m;
        public Buffer(GLFWVidMode m) { this.m = m; this.lim = 1; }
        public int width() { return m.width(); }
        public int height() { return m.height(); }
        public int redBits() { return m.redBits(); }
        public int greenBits() { return m.greenBits(); }
        public int blueBits() { return m.blueBits(); }
        public int refreshRate() { return m.refreshRate(); }
    }
}
