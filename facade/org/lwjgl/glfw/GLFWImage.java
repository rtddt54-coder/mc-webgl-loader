package org.lwjgl.glfw;
import java.nio.ByteBuffer;
import org.lwjgl.system.*;
public class GLFWImage {
    public static Buffer malloc(int c, MemoryStack s) { return new Buffer(); }
    public static class Buffer extends CustomBuffer<Buffer> {
        public Buffer width(int w) { return this; }
        public Buffer height(int h) { return this; }
        public Buffer pixels(ByteBuffer p) { return this; }
    }
}
