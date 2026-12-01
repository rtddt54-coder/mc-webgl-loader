package org.lwjgl;
import java.nio.*;
public final class BufferUtils {
    public static ByteBuffer createByteBuffer(int c) { return ByteBuffer.allocateDirect(c).order(ByteOrder.nativeOrder()); }
    public static ShortBuffer createShortBuffer(int c) { return createByteBuffer(c * 2).asShortBuffer(); }
    public static IntBuffer createIntBuffer(int c) { return createByteBuffer(c * 4).asIntBuffer(); }
    public static LongBuffer createLongBuffer(int c) { return createByteBuffer(c * 8).asLongBuffer(); }
    public static FloatBuffer createFloatBuffer(int c) { return createByteBuffer(c * 4).asFloatBuffer(); }
    public static DoubleBuffer createDoubleBuffer(int c) { return createByteBuffer(c * 8).asDoubleBuffer(); }
}
