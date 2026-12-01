package org.lwjgl.system;
import java.nio.*;
import org.lwjgl.*;
public class MemoryStack implements AutoCloseable {
    public static MemoryStack stackPush() { return new MemoryStack(); }
    public static MemoryStack stackGet() { return new MemoryStack(); }
    public IntBuffer mallocInt(int n) { return BufferUtils.createIntBuffer(n); }
    public IntBuffer callocInt(int n) { return BufferUtils.createIntBuffer(n); }
    public IntBuffer ints(int... v) { IntBuffer b = mallocInt(v.length); b.put(v).flip(); return b; }
    public LongBuffer mallocLong(int n) { return BufferUtils.createLongBuffer(n); }
    public FloatBuffer mallocFloat(int n) { return BufferUtils.createFloatBuffer(n); }
    public ByteBuffer malloc(int n) { return BufferUtils.createByteBuffer(n); }
    public ByteBuffer calloc(int n) { return BufferUtils.createByteBuffer(n); }
    public long nmalloc(int bytes) { return MemoryUtil.nmemAlloc(bytes); }
    public ByteBuffer UTF8(CharSequence s) { byte[] b = (s + "\0").getBytes(); ByteBuffer buf = malloc(b.length); buf.put(b).flip(); return buf; }
    public PointerBuffer mallocPointer(int n) { return PointerBuffer.allocateDirect(n); }
    public void pop() {}
    @Override public void close() {}
}
