package org.lwjgl.system;
public interface SharedLibrary {
    String getName();
    long getFunctionAddress(CharSequence name);
    class Default implements SharedLibrary {
        private final String name;
        public Default(String name) { this.name = name; }
        public String getName() { return name; }
        public long getFunctionAddress(CharSequence name) { return 1L; }
    }
}
