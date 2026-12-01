package org.lwjgl.system;
import java.nio.*;
import java.nio.charset.StandardCharsets;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

public final class MemoryUtil {
    public static final long NULL = 0L;
    private static final AtomicLong NEXT_ADDR = new AtomicLong(0x1000_0000L);
    private static final Map<Long, ByteBuffer> BLOCKS = new ConcurrentHashMap<>();
    private static final Map<Buffer, Long> BUF_TO_ADDR = new ConcurrentHashMap<>();

    public interface MemoryAllocator {
        long malloc(long size);
        long calloc(long num, long size);
        long realloc(long ptr, long size);
        void free(long ptr);
    }

    private static final MemoryAllocator ALLOC = new MemoryAllocator() {
        @Override public long malloc(long size) { return nmemAlloc(size); }
        @Override public long calloc(long num, long size) { return nmemCalloc(num, size); }
        @Override public long realloc(long ptr, long size) {
            long next = nmemAlloc(size);
            ByteBuffer old = findBlock(ptr);
            if (old != null) {
                int off = (int)(ptr - baseAddr(ptr));
                int len = Math.min((int) size, old.capacity() - off);
                ByteBuffer dst = BLOCKS.get(next);
                for (int i = 0; i < len; i++) dst.put(i, old.get(off + i));
                nmemFree(ptr);
            }
            return next;
        }
        @Override public void free(long ptr) { nmemFree(ptr); }
    };

    public static MemoryAllocator getAllocator(boolean tracked) { return ALLOC; }

    private static long baseAddr(long addr) {
        for (Map.Entry<Long, ByteBuffer> e : BLOCKS.entrySet()) {
            long base = e.getKey();
            if (addr >= base && addr < base + e.getValue().capacity()) return base;
        }
        return 0L;
    }

    private static ByteBuffer findBlock(long addr) {
        long base = baseAddr(addr);
        return base == 0L ? null : BLOCKS.get(base);
    }

    public static long nmemAlloc(long size) {
        int cap = Math.max(1, (int) size);
        ByteBuffer buf = ByteBuffer.allocateDirect(cap).order(ByteOrder.nativeOrder());
        long addr = NEXT_ADDR.getAndAdd((cap + 15L) & ~15L);
        BLOCKS.put(addr, buf);
        BUF_TO_ADDR.put(buf, addr);
        return addr;
    }

    public static long nmemCalloc(long num, long size) { return nmemAlloc(num * size); }
    public static void nmemFree(long ptr) { ByteBuffer b = BLOCKS.remove(ptr); if (b != null) BUF_TO_ADDR.remove(b); }

    public static ByteBuffer memAlloc(int size) {
        long addr = nmemAlloc(size);
        return BLOCKS.get(addr).duplicate().order(ByteOrder.nativeOrder());
    }
    public static IntBuffer memAllocInt(int size) { return memAlloc(size * 4).asIntBuffer(); }
    public static FloatBuffer memAllocFloat(int size) { return memAlloc(size * 4).asFloatBuffer(); }

    public static ByteBuffer memRealloc(ByteBuffer ptr, int size) {
        ByteBuffer next = memAlloc(size);
        if (ptr != null) {
            ByteBuffer dup = ptr.duplicate();
            dup.position(0);
            dup.limit(Math.min(ptr.capacity(), size));
            next.put(dup);
            next.position(0);
            memFree(ptr);
        }
        return next;
    }

    public static void memFree(Buffer ptr) {
        if (ptr == null) return;
        Long addr = BUF_TO_ADDR.remove(ptr);
        if (addr != null) BLOCKS.remove(addr);
    }

    public static long memAddress0(Buffer buf) {
        if (buf == null) return 0L;
        Long addr = BUF_TO_ADDR.get(buf);
        if (addr != null) return addr;
        ByteBuffer bb = buf instanceof ByteBuffer ? (ByteBuffer) buf : ByteBuffer.allocateDirect(buf.capacity() * 4).order(ByteOrder.nativeOrder());
        long next = NEXT_ADDR.getAndAdd((bb.capacity() + 15L) & ~15L);
        BLOCKS.put(next, bb);
        BUF_TO_ADDR.put(buf, next);
        return next;
    }

    public static long memAddress(ByteBuffer buf) { return buf == null ? 0L : memAddress0(buf) + buf.position(); }

    public static ByteBuffer memByteBuffer(long address, int capacity) {
        ByteBuffer b = findBlock(address);
        if (b == null) return ByteBuffer.allocateDirect(capacity).order(ByteOrder.nativeOrder());
        int off = (int)(address - baseAddr(address));
        ByteBuffer dup = b.duplicate().order(ByteOrder.nativeOrder());
        dup.position(off);
        dup.limit(Math.min(b.capacity(), off + capacity));
        return dup.slice().order(ByteOrder.nativeOrder());
    }

    public static IntBuffer memIntBuffer(long address, int capacity) { return memByteBuffer(address, capacity * 4).asIntBuffer(); }

    public static ByteBuffer memSlice(ByteBuffer buf, int offset, int capacity) {
        ByteBuffer dup = buf.duplicate().order(ByteOrder.nativeOrder());
        dup.position(offset);
        dup.limit(offset + capacity);
        return dup.slice().order(ByteOrder.nativeOrder());
    }

    public static void memCopy(long src, long dst, long bytes) {
        ByteBuffer s = findBlock(src), d = findBlock(dst);
        if (s == null || d == null) return;
        int so = (int)(src - baseAddr(src)), doff = (int)(dst - baseAddr(dst));
        for (int i = 0; i < (int) bytes; i++) d.put(doff + i, s.get(so + i));
    }

    public static void memSet(long ptr, int value, long bytes) {
        ByteBuffer d = findBlock(ptr);
        if (d == null) return;
        int doff = (int)(ptr - baseAddr(ptr));
        for (int i = 0; i < (int) bytes; i++) d.put(doff + i, (byte) value);
    }

    public static byte memGetByte(long ptr) { ByteBuffer b = findBlock(ptr); return b == null ? 0 : b.get((int)(ptr - baseAddr(ptr))); }
    public static void memPutByte(long ptr, byte val) { ByteBuffer b = findBlock(ptr); if (b != null) b.put((int)(ptr - baseAddr(ptr)), val); }
    public static int memGetInt(long ptr) { ByteBuffer b = findBlock(ptr); return b == null ? 0 : b.getInt((int)(ptr - baseAddr(ptr))); }
    public static void memPutInt(long ptr, int val) { ByteBuffer b = findBlock(ptr); if (b != null) b.putInt((int)(ptr - baseAddr(ptr)), val); }

    public static String memUTF8(long ptr) {
        ByteBuffer b = findBlock(ptr);
        if (b == null) return "";
        int off = (int)(ptr - baseAddr(ptr)), end = off;
        while (end < b.capacity() && b.get(end) != 0) end++;
        byte[] arr = new byte[end - off];
        for (int i = 0; i < arr.length; i++) arr[i] = b.get(off + i);
        return new String(arr, StandardCharsets.UTF_8);
    }
}
