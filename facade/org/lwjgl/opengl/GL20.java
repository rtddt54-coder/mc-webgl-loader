package org.lwjgl.opengl;
public class GL20 extends GL15 {

    public static native void glClear(int mask);
    public static native void glClearColor(float r, float g, float b, float a);
    public static native void glClearDepth(double depth);
    public static native void glClearStencil(int stencil);
    public static native void glViewport(int x, int y, int width, int height);
    public static native void glScissor(int x, int y, int width, int height);
    public static native void glEnable(int cap);
    public static native void glDisable(int cap);
    public static native boolean glIsEnabled(int cap);
    public static native void glBlendFunc(int sfactor, int dfactor);
    public static native void glBlendFuncSeparate(int srcRGB, int dstRGB, int srcAlpha, int dstAlpha);
    public static native void glBlendEquation(int mode);
    public static native void glBlendEquationSeparate(int modeRGB, int modeAlpha);
    public static native void glBlendColor(float r, float g, float b, float a);
    public static native void glDepthFunc(int func);
    public static native void glDepthMask(boolean flag);
    public static native void glDepthRange(double near, double far);
    public static native void glCullFace(int mode);
    public static native void glFrontFace(int mode);
    public static native void glColorMask(boolean r, boolean g, boolean b, boolean a);
    public static native void glStencilFunc(int func, int ref, int mask);
    public static native void glStencilOp(int sfail, int dpfail, int dppass);
    public static native void glStencilMask(int mask);
    public static native void glPolygonOffset(float factor, float units);
    public static native void glLineWidth(float width);
    public static native void glPointSize(float size);
    public static native void glPolygonMode(int face, int mode);
    public static native void glPixelStorei(int pname, int param);
    public static native void glHint(int target, int mode);
    public static native int glGetError();
    public static native String glGetString(int name);
    public static native String glGetStringi(int name, int index);
    public static native void glGetIntegerv(int pname, int[] out);
    public static native void glGetFloatv(int pname, float[] out);
    public static native void glGetBooleanv(int pname, byte[] out);
    public static native void glGenBuffers(int count, int[] out);
    public static native void glDeleteBuffers(int count, int[] buffers);
    public static native void glBindBuffer(int target, int buffer);
    public static native void glBufferData(int target, float[] data, int usage);
    public static native void glBufferSubData(int target, long offset, float[] data);
    public static native void glGetBufferSubData(int target, long offset, long size, float[] data);
    public static native void glCopyBufferSubData(int readTarget, int writeTarget, long readOffset, long writeOffset, long size);
    public static native boolean glIsBuffer(int buffer);
    public static native long glMapBufferRange(int target, int offset, int length, int access);
    public static native boolean glUnmapBuffer(int target);
    public static native void glGenVertexArrays(int count, int[] out);
    public static native void glBindVertexArray(int array);
    public static native void glDeleteVertexArrays(int count, int[] arrays);
    public static native boolean glIsVertexArray(int array);
    public static native int glCreateShader(int type);
    public static native void glShaderSource(int shader, CharSequence source);
    public static native void glCompileShader(int shaderHandle);
    public static native int glGetShaderiv(int shaderHandle, int pname);
    public static native String glGetShaderInfoLog(int shaderHandle);
    public static native void glDeleteShader(int shaderHandle);
    public static native boolean glIsShader(int shaderHandle);
    public static native int glCreateProgram();
    public static native void glAttachShader(int programHandle, int shaderHandle);
    public static native void glDetachShader(int programHandle, int shaderHandle);
    public static native void glBindAttribLocation(int program, int index, CharSequence name);
    public static native void glLinkProgram(int programHandle);
    public static native int glGetProgramiv(int programHandle, int pname);
    public static native String glGetProgramInfoLog(int programHandle);
    public static native void glUseProgram(int programHandle);
    public static native void glDeleteProgram(int programHandle);
    public static native boolean glIsProgram(int programHandle);
    public static native int glGetAttribLocation(int program, CharSequence name);
    public static native int glGetUniformLocation(int program, CharSequence name);
    public static native void glBindFragDataLocation(int program, int color, CharSequence name);
    public static native void glUniform1i(int location, int value);
    public static native void glUniform1f(int location, float value);
    public static native void glUniform2f(int location, float x, float y);
    public static native void glUniform2i(int location, int x, int y);
    public static native void glUniform3f(int location, float x, float y, float z);
    public static native void glUniform4f(int location, float x, float y, float z, float w);
    public static native void glUniform1fv(int location, int count, float[] value);
    public static native void glUniform2fv(int location, int count, float[] value);
    public static native void glUniform3fv(int location, int count, float[] value);
    public static native void glUniform4fv(int location, int count, float[] value);
    public static native void glUniform1iv(int location, int count, int[] value);
    public static native void glUniform2iv(int location, int count, int[] value);
    public static native void glUniformMatrix3fv(int location, boolean transpose, float[] value);
    public static native void glUniformMatrix4fv(int location, boolean transpose, float[] value);
    public static native int glGetUniformBlockIndex(int program, CharSequence name);
    public static native void glUniformBlockBinding(int programHandle, int blockIndex, int binding);
    public static native void glGenTextures(int count, int[] out);
    public static native void glBindTexture(int target, int texture);
    public static native void glActiveTexture(int texture);
    public static native void glTexParameteri(int target, int pname, int param);
    public static native void glTexParameterf(int target, int pname, float param);
    public static native void glTexImage2D(int target, int level, int internalformat, int width, int height, int border, int format, int type, byte[] pixels);
    public static native void glTexSubImage2D(int target, int level, int xoffset, int yoffset, int width, int height, int format, int type, byte[] pixels);
    public static native void glTexStorage2D(int target, int levels, int internalformat, int width, int height);
    public static native void glGenerateMipmap(int target);
    public static native void glDeleteTextures(int count, int[] textures);
    public static native boolean glIsTexture(int texture);
    public static native void glDrawArrays(int mode, int first, int count);
    public static native void glDrawElements(int mode, int count, int type, long indices);
    public static native void glDrawArraysInstanced(int mode, int first, int count, int instanceCount);
    public static native void glDrawElementsInstanced(int mode, int count, int type, long indices, int instanceCount);
    public static native void glVertexAttribPointer(int index, int size, int type, boolean normalized, int stride, long pointer);
    public static native void glVertexAttribIPointer(int index, int size, int type, int stride, long pointer);
    public static native void glEnableVertexAttribArray(int index);
    public static native void glDisableVertexAttribArray(int index);
    public static native void glVertexAttribDivisor(int index, int divisor);
    public static native void glGenFramebuffers(int count, int[] out);
    public static native void glBindFramebuffer(int target, int framebuffer);
    public static native void glFramebufferTexture2D(int target, int attachment, int textarget, int texture, int level);
    public static native void glFramebufferRenderbuffer(int target, int attachment, int renderbuffertarget, int renderbuffer);
    public static native int glCheckFramebufferStatus(int target);
    public static native void glDeleteFramebuffers(int count, int[] framebuffers);
    public static native void glDrawBuffers(int count, int[] buffers);
    public static native void glReadBuffer(int src);
    public static native void glBlitFramebuffer(int srcX0, int srcY0, int srcX1, int srcY1, int dstX0, int dstY0, int dstX1, int dstY1, int mask, int filter);
    public static native void glGenRenderbuffers(int count, int[] out);
    public static native void glBindRenderbuffer(int target, int renderbuffer);
    public static native void glRenderbufferStorage(int target, int internalformat, int width, int height);
    public static native void glRenderbufferStorageMultisample(int target, int samples, int internalformat, int width, int height);
    public static native void glDeleteRenderbuffers(int count, int[] renderbuffers);
    public static native void glReadPixels(int x, int y, int width, int height, int format, int type, byte[] pixels);
    public static native void glGetInternalformativ(int target, int internalformat, int pname, int bufSize, int[] params);
    public static native long glFenceSync(int condition, int flags);
    public static native int glClientWaitSync(long sync, int flags, long timeout);
    public static native void glDeleteSync(long sync);
    public static native void glWaitSync(long sync, int flags, long timeout);
    public static native void glFinish();
    public static native void glFlush();
    public static native void glBindBufferBase(int target, int index, int buffer);
    public static native void glBindBufferRange(int target, int index, int buffer, long offset, long size);
    public static native void glGetIntegeri_v(int target, int index, int[] out);
    public static native void glGetInteger64v(int pname, long[] out);

    private static float[] toFloatArray(java.nio.FloatBuffer b) {
        if (b == null) return new float[0];
        java.nio.FloatBuffer d = b.duplicate();
        float[] a = new float[d.remaining()];
        d.get(a);
        return a;
    }
    private static int[] toIntArray(java.nio.IntBuffer b) {
        if (b == null) return new int[0];
        java.nio.IntBuffer d = b.duplicate();
        int[] a = new int[d.remaining()];
        d.get(a);
        return a;
    }
    private static byte[] toByteArray(java.nio.Buffer b) {
        if (b == null) return null;
        if (b instanceof java.nio.ByteBuffer) {
            java.nio.ByteBuffer d = ((java.nio.ByteBuffer) b).duplicate();
            byte[] a = new byte[d.remaining()];
            d.get(a);
            return a;
        }
        if (b instanceof java.nio.IntBuffer) {
            java.nio.IntBuffer d = ((java.nio.IntBuffer) b).duplicate();
            byte[] a = new byte[d.remaining() * 4];
            java.nio.ByteBuffer.wrap(a).order(java.nio.ByteOrder.nativeOrder()).asIntBuffer().put(d);
            return a;
        }
        return null;
    }
    public static int glGenTextures() { int[] a = new int[1]; glGenTextures(1, a); return a[0]; }
    public static void glGenTextures(int[] a) { glGenTextures(a.length, a); }
    public static void glDeleteTextures(int t) { glDeleteTextures(1, new int[]{t}); }
    public static void glDeleteTextures(int[] a) { glDeleteTextures(a.length, a); }
    public static int glGetInteger(int p) { int[] a = new int[1]; glGetIntegerv(p, a); return a[0]; }
    public static int glGenBuffers() { int[] a = new int[1]; glGenBuffers(1, a); return a[0]; }
    public static void glDeleteBuffers(int b) { glDeleteBuffers(1, new int[]{b}); }
    public static int glGenVertexArrays() { int[] a = new int[1]; glGenVertexArrays(1, a); return a[0]; }
    public static void glDeleteVertexArrays(int v) { glDeleteVertexArrays(1, new int[]{v}); }
    public static int glGenFramebuffers() { int[] a = new int[1]; glGenFramebuffers(1, a); return a[0]; }
    public static void glDeleteFramebuffers(int f) { glDeleteFramebuffers(1, new int[]{f}); }
    public static int glGenRenderbuffers() { int[] a = new int[1]; glGenRenderbuffers(1, a); return a[0]; }
    public static void glDeleteRenderbuffers(int r) { glDeleteRenderbuffers(1, new int[]{r}); }
    public static int glGetShaderi(int s, int p) { return glGetShaderiv(s, p); }
    public static int glGetProgrami(int pr, int p) { return glGetProgramiv(pr, p); }
    public static String glGetShaderInfoLog(int s, int maxLen) { return glGetShaderInfoLog(s); }
    public static String glGetProgramInfoLog(int pr, int maxLen) { return glGetProgramInfoLog(pr); }
    public static void glBufferData(int t, long size, int u) { glBufferData(t, new float[(int)(size / 4) + 1], u); }
    public static void glBufferData(int t, java.nio.ByteBuffer d, int u) {
        if (d == null) { glBufferData(t, 0L, u); return; }
        java.nio.FloatBuffer fb = d.duplicate().order(java.nio.ByteOrder.nativeOrder()).asFloatBuffer();
        float[] a = new float[fb.remaining()]; fb.get(a);
        glBufferData(t, a, u);
    }
    public static native long glMapBuffer(int t, int a, long len, java.nio.ByteBuffer old);
    public static java.nio.ByteBuffer glMapBuffer(int t, int a) { return org.lwjgl.system.MemoryUtil.memAlloc(65536); }
    public static void glTexImage2D(int t, int l, int inf, int w, int h, int b, int f, int ty, java.nio.IntBuffer p) { glTexImage2D(t, l, inf, w, h, b, f, ty, toByteArray(p)); }
    public static void glTexImage2D(int t, int l, int inf, int w, int h, int b, int f, int ty, long ptr) { glTexImage2D(t, l, inf, w, h, b, f, ty, ptr == 0L ? null : toByteArray(org.lwjgl.system.MemoryUtil.memByteBuffer(ptr, w * h * 4))); }
    public static void glTexSubImage2D(int t, int l, int xo, int yo, int w, int h, int f, int ty, java.nio.IntBuffer p) { glTexSubImage2D(t, l, xo, yo, w, h, f, ty, toByteArray(p)); }
    public static void glTexSubImage2D(int t, int l, int xo, int yo, int w, int h, int f, int ty, long ptr) { glTexSubImage2D(t, l, xo, yo, w, h, f, ty, ptr == 0L ? null : toByteArray(org.lwjgl.system.MemoryUtil.memByteBuffer(ptr, w * h * 4))); }
    public static void glReadPixels(int x, int y, int w, int h, int f, int ty, java.nio.ByteBuffer p) { byte[] a = new byte[p.remaining()]; glReadPixels(x, y, w, h, f, ty, a); p.duplicate().put(a); }
    public static void glReadPixels(int x, int y, int w, int h, int f, int ty, long ptr) { if (ptr != 0L) glReadPixels(x, y, w, h, f, ty, org.lwjgl.system.MemoryUtil.memByteBuffer(ptr, w * h * 4)); }
    public static void glGetTexImage(int t, int l, int f, int ty, long ptr) {}
    public static int glGetTexLevelParameteri(int t, int l, int p) { return 0; }
    public static void glDrawPixels(int w, int h, int f, int ty, long ptr) {}
    public static void glLogicOp(int op) {}
    public static void glCopyTexSubImage2D(int t, int l, int xo, int yo, int x, int y, int w, int h) {}
    public static void glUniform1fv(int l, java.nio.FloatBuffer v) { float[] a = toFloatArray(v); glUniform1fv(l, a.length, a); }
    public static void glUniform2fv(int l, java.nio.FloatBuffer v) { float[] a = toFloatArray(v); glUniform2fv(l, a.length / 2, a); }
    public static void glUniform3fv(int l, java.nio.FloatBuffer v) { float[] a = toFloatArray(v); glUniform3fv(l, a.length / 3, a); }
    public static void glUniform4fv(int l, java.nio.FloatBuffer v) { float[] a = toFloatArray(v); glUniform4fv(l, a.length / 4, a); }
    public static void glUniform1iv(int l, java.nio.IntBuffer v) { int[] a = toIntArray(v); glUniform1iv(l, a.length, a); }
    public static void glUniform2iv(int l, java.nio.IntBuffer v) { int[] a = toIntArray(v); glUniform2iv(l, a.length / 2, a); }
    public static void glUniform3iv(int l, java.nio.IntBuffer v) { int[] a = toIntArray(v); glUniform3iv(l, a.length / 3, a); }
    public static void glUniform4iv(int l, java.nio.IntBuffer v) { int[] a = toIntArray(v); glUniform4iv(l, a.length / 4, a); }
    public static void glUniform3iv(int l, int c, int[] v) {}
    public static void glUniform4iv(int l, int c, int[] v) {}
    public static void glUniformMatrix2fv(int l, boolean tr, java.nio.FloatBuffer v) {}
    public static void glUniformMatrix3fv(int l, boolean tr, java.nio.FloatBuffer v) { glUniformMatrix3fv(l, tr, toFloatArray(v)); }
    public static void glUniformMatrix4fv(int l, boolean tr, java.nio.FloatBuffer v) { glUniformMatrix4fv(l, tr, toFloatArray(v)); }


}
