package org.lwjgl.system;
import java.util.function.Consumer;
public final class Library {
    public static final String JNI_LIBRARY_NAME = "lwjgl";
    public static void initialize() {}
    public static void loadSystem(String name) {}
    public static void loadSystem(Consumer<String> load, Consumer<String> loadLibrary, Class<?> context, String libName) {}
    public static SharedLibrary loadNative(Class<?> context, String moduleName, String name) { return new SharedLibrary.Default(name); }
    public static SharedLibrary loadNative(Class<?> context, String moduleName, String name, boolean bundledWithLWJGL) { return new SharedLibrary.Default(name); }
    public static SharedLibrary loadNative(String name) { return new SharedLibrary.Default(name); }
}
