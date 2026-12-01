package org.lwjgl;
import java.nio.*;
public class PointerBuffer {
    private final long[] data;
    private int pos = 0, lim;
    public PointerBuffer(int c) { this.data = new long[c]; this.lim = c; }
    public static PointerBuffer allocateDirect(int c) { return new PointerBuffer(c); }
    public long address0() { return 1L; }
    public int limit() { return lim; }
    public PointerBuffer limit(int l) { this.lim = l; return this; }
    public int position() { return pos; }
    public PointerBuffer position(int p) { this.pos = p; return this; }
    public long get() { return data[pos++]; }
    public long get(int i) { return data[i]; }
    public PointerBuffer put(long v) { data[pos++] = v; return this; }
    public PointerBuffer put(int i, long v) { data[i] = v; return this; }
    public PointerBuffer put(ByteBuffer b) { return put(1L); }
    public FloatBuffer getFloatBuffer(int o, int s) { return BufferUtils.createFloatBuffer(s); }
    public PointerBuffer getPointerBuffer(int s) { return new PointerBuffer(s); }
}
