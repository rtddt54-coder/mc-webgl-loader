package com.sun.jna;
public final class Native {
    static { if (true) throw new UnsatisfiedLinkError("JNA disabled in browser"); }
}
