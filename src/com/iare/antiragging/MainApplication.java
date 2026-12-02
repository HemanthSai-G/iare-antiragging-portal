package com.iare.antiragging;

import java.awt.Desktop;
import java.io.BufferedReader;
import java.io.File;
import java.io.InputStreamReader;
import java.net.URI;
import java.util.concurrent.atomic.AtomicBoolean;

/**
 * Eclipse Java Launcher for IARE Anti-Ragging Portal.
 * 
 * Allows running the full-stack portal directly from Eclipse via:
 * "Run As -> Java Application" or the green Run button.
 */
public class MainApplication {

    private static final String APP_URL = "http://localhost:5000";
    private static final int PORT = 5000;

    public static void main(String[] args) {
        System.out.println("====================================================");
        System.out.println("🛡️  IARE Anti-Ragging Portal - Eclipse Java Launcher");
        System.out.println("====================================================");

        try {
            // Determine project root directory
            File projectDir = new File(System.getProperty("user.dir"));
            File serverScript = new File(projectDir, "server/server.js");

            if (!serverScript.exists()) {
                // If Eclipse executed with a different working directory, try parent or locate it
                File altServer = new File("server/server.js");
                if (altServer.exists()) {
                    projectDir = altServer.getAbsoluteFile().getParentFile().getParentFile();
                    serverScript = altServer;
                }
            }

            System.out.println("[Eclipse Launcher] Project directory: " + projectDir.getAbsolutePath());

            // Locate node.exe executable
            String nodeExecutable = findNodeExecutable();
            System.out.println("[Eclipse Launcher] Node runtime found: " + nodeExecutable);

            // Build process to start the server
            ProcessBuilder processBuilder = new ProcessBuilder(nodeExecutable, "server/server.js");
            processBuilder.directory(projectDir);
            processBuilder.redirectErrorStream(true);

            System.out.println("[Eclipse Launcher] Starting server backend & React frontend...");
            Process process = processBuilder.start();

            // Register shutdown hook so terminating in Eclipse stops the node process
            Runtime.getRuntime().addShutdownHook(new Thread(() -> {
                System.out.println("\n[Eclipse Launcher] Terminating portal server process...");
                if (process.isAlive()) {
                    process.destroyForcibly();
                }
            }));

            // Stream console output from Node to Eclipse console
            AtomicBoolean browserOpened = new AtomicBoolean(false);
            Thread outputReader = new Thread(() -> {
                try (BufferedReader reader = new BufferedReader(new InputStreamReader(process.getInputStream()))) {
                    String line;
                    while ((line = reader.readLine()) != null) {
                        System.out.println(line);

                        // Once server is up, open browser automatically
                        if (!browserOpened.get() && line.contains("running on port")) {
                            browserOpened.set(true);
                            openBrowser(APP_URL);
                        }
                    }
                } catch (Exception e) {
                    // Stream closed on process exit
                }
            });
            outputReader.start();

            // Fallback: open browser after 2 seconds if string matching didn't trigger
            new Thread(() -> {
                try {
                    Thread.sleep(2000);
                    if (!browserOpened.get() && process.isAlive()) {
                        browserOpened.set(true);
                        openBrowser(APP_URL);
                    }
                } catch (InterruptedException ignored) {}
            }).start();

            // Wait for process to complete
            int exitCode = process.waitFor();
            System.out.println("[Eclipse Launcher] Portal server exited with code: " + exitCode);

        } catch (Exception e) {
            System.err.println("[Eclipse Launcher] Error starting portal: " + e.getMessage());
            e.printStackTrace();
        }
    }

    private static String findNodeExecutable() {
        // Check common default locations on Windows
        String[] possiblePaths = {
            "C:\\Program Files\\nodejs\\node.exe",
            "C:\\Program Files (x86)\\nodejs\\node.exe",
            System.getenv("ProgramFiles") + "\\nodejs\\node.exe",
            System.getenv("LOCALAPPDATA") + "\\Programs\\node\\node.exe"
        };

        for (String path : possiblePaths) {
            if (path != null && new File(path).exists()) {
                return path;
            }
        }

        // Fall back to PATH lookup
        return "node";
    }

    private static void openBrowser(String url) {
        try {
            if (Desktop.isDesktopSupported() && Desktop.getDesktop().isSupported(Desktop.Action.BROWSE)) {
                System.out.println("[Eclipse Launcher] Automatically launching browser at " + url + " ...");
                Desktop.getDesktop().browse(new URI(url));
            } else {
                // Windows fallback
                Runtime.getRuntime().exec(new String[]{"rundll32", "url.dll,FileProtocolHandler", url});
            }
        } catch (Exception e) {
            System.out.println("[Eclipse Launcher] Could not auto-launch browser: " + e.getMessage());
            System.out.println("[Eclipse Launcher] Please open " + url + " manually in your browser.");
        }
    }
}
