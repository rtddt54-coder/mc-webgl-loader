package org.lwjgl.system;
public abstract class CustomBuffer<SELF extends CustomBuffer<SELF>> {
    protected int pos = 0, lim = 1;
    public int limit() { return lim; }
    @SuppressWarnings("unchecked") public SELF position(int p) { pos = p; return (SELF) this; }
    public void free() {}
    public void close() {}
}
