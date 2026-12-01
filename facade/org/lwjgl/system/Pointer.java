package org.lwjgl.system;
public interface Pointer {
    long address();
    abstract class Default implements Pointer {
        protected long address;
        @Override public long address() { return address; }
    }
}
