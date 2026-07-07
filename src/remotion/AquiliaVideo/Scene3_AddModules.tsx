import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { TerminalWindow, getTypedText, BlinkingCursor } from "./Terminal";
import { MaterialFolderOpenIcon, MaterialPythonIcon, MaterialTextIcon, MaterialConfigIcon } from "./VSCode";
import { interFontFamily, monoFontFamily } from "./fonts";

export const Scene3_AddModules: React.FC = () => {
  const frame = useCurrentFrame();

  // TIMING MAP (relative to Scene 3 start - total 480 frames)
  // 0 - 30: Wait
  // 30 - 110: Typing command 1 (aq add module users)
  // 110 - 130: Wait
  // 130 - 200: Output 1 streams in
  // 200 - 240: Wait
  // 240 - 270: Prompt 2 appears
  // 270 - 350: Typing command 2 (aq add module posts)
  // 350 - 370: Wait
  // 370 - 440: Output 2 streams in
  // 440 - 480: Hold

  const cmd1 = "aq add module users";
  const cmd2 = "aq add module posts";

  const typedCmd1 = getTypedText(cmd1, frame, 30, 80);
  const isTypingCmd1 = frame >= 30 && frame < 110;
  const showCmd1Cursor = frame >= 0 && frame < 130 && !isTypingCmd1 ? (Math.floor(frame / 10) % 2 === 0) : isTypingCmd1;

  const showOutput1 = frame >= 130;
  const getLine1ShowFrame = (index: number) => {
    const bases = [130, 135, 140, 145, 150, 155, 160, 165, 170, 185];
    return bases[index] || 9999;
  };

  const showPrompt2 = frame >= 240;
  const typedCmd2 = getTypedText(cmd2, frame, 270, 80);
  const isTypingCmd2 = frame >= 270 && frame < 350;
  const showCmd2Cursor = frame >= 240 && frame < 370 && !isTypingCmd2 ? (Math.floor(frame / 10) % 2 === 0) : isTypingCmd2;

  const showOutput2 = frame >= 370;
  const getLine2ShowFrame = (index: number) => {
    const bases = [370, 375, 380, 385, 390, 395, 400, 405, 410, 425];
    return bases[index] || 9999;
  };

  const showFinalPrompt = frame >= 440;

  // File tree highlights
  const getFileHighlight = (createFrame: number) => {
    if (frame < createFrame) return 0;
    const diff = frame - createFrame;
    if (diff < 20) {
      return interpolate(diff, [0, 20], [1, 0]);
    }
    return 0;
  };

  const getFileVisible = (createFrame: number) => {
    return frame >= createFrame;
  };

  const treeNodes = [
    { name: "workspace.py", isDir: false, icon: <MaterialPythonIcon />, createFrame: 0 },
    { name: "starter.py", isDir: false, icon: <MaterialPythonIcon />, createFrame: 0 },
    { name: "modules/", isDir: true, icon: <MaterialFolderOpenIcon />, createFrame: 0 },
    
    // Users module (appears in Output 1)
    { name: "  ├── users/", isDir: true, icon: <MaterialFolderOpenIcon />, createFrame: getLine1ShowFrame(0) },
    { name: "  │   ├── __init__.py", isDir: false, icon: <MaterialPythonIcon />, createFrame: getLine1ShowFrame(1) },
    { name: "  │   ├── manifest.py", isDir: false, icon: <MaterialPythonIcon />, createFrame: getLine1ShowFrame(2) },
    { name: "  │   ├── blueprints.py", isDir: false, icon: <MaterialPythonIcon />, createFrame: getLine1ShowFrame(3) },
    { name: "  │   ├── controllers.py", isDir: false, icon: <MaterialPythonIcon />, createFrame: getLine1ShowFrame(4) },
    { name: "  │   ├── services.py", isDir: false, icon: <MaterialPythonIcon />, createFrame: getLine1ShowFrame(5) },
    { name: "  │   ├── faults.py", isDir: false, icon: <MaterialPythonIcon />, createFrame: getLine1ShowFrame(6) },
    { name: "  │   └── models.py", isDir: false, icon: <MaterialPythonIcon />, createFrame: getLine1ShowFrame(7) },
    
    // Posts module (appears in Output 2)
    { name: "  └── posts/", isDir: true, icon: <MaterialFolderOpenIcon />, createFrame: getLine2ShowFrame(0) },
    { name: "      ├── __init__.py", isDir: false, icon: <MaterialPythonIcon />, createFrame: getLine2ShowFrame(1) },
    { name: "      ├── manifest.py", isDir: false, icon: <MaterialPythonIcon />, createFrame: getLine2ShowFrame(2) },
    { name: "      ├── blueprints.py", isDir: false, icon: <MaterialPythonIcon />, createFrame: getLine2ShowFrame(3) },
    { name: "      ├── controllers.py", isDir: false, icon: <MaterialPythonIcon />, createFrame: getLine2ShowFrame(4) },
    { name: "      ├── services.py", isDir: false, icon: <MaterialPythonIcon />, createFrame: getLine2ShowFrame(5) },
    { name: "      ├── faults.py", isDir: false, icon: <MaterialPythonIcon />, createFrame: getLine2ShowFrame(6) },
    { name: "      └── models.py", isDir: false, icon: <MaterialPythonIcon />, createFrame: getLine2ShowFrame(7) },

    // Tests and extras
    { name: "tests/", isDir: true, icon: <MaterialFolderOpenIcon />, createFrame: 0 },
    { name: "  ├── conftest.py", isDir: false, icon: <MaterialPythonIcon />, createFrame: 0 },
    { name: "  └── test_smoke.py", isDir: false, icon: <MaterialPythonIcon />, createFrame: 0 },
    { name: "requirements.txt", isDir: false, icon: <MaterialTextIcon />, createFrame: 0 },
    { name: ".env.example", isDir: false, icon: <MaterialConfigIcon />, createFrame: 0 },
    { name: "Makefile", isDir: false, icon: <MaterialConfigIcon />, createFrame: 0 },
  ];

  // Camera scale (1.0 -> 1.03)
  const cameraScale = interpolate(frame, [30, 480], [1.0, 1.03], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#02040a", // Brand dark background
        padding: 50,
        display: "flex",
        flexDirection: "row",
        gap: 40,
        transform: `scale(${cameraScale})`,
      }}
    >
      {/* Context Label (Bottom-Left Pill) */}
      <div
        style={{
          position: "absolute",
          bottom: 30,
          left: 50,
          backgroundColor: "#0a0a0a",
          border: "1px solid #27272a",
          padding: "8px 16px",
          borderRadius: 20,
          color: "#e4e4e7",
          fontFamily: interFontFamily,
          fontSize: 14,
          fontWeight: 600,
          letterSpacing: "0.05em",
          zIndex: 10,
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.4)",
        }}
      >
        STEP 3 · ADD SYSTEM MODULES
      </div>

      {/* Left Pane: Terminal Window */}
      <div style={{ flex: 6, display: "flex", flexDirection: "column", height: "100%", paddingBottom: 40 }}>
        <TerminalWindow title="Terminal · blog-api">
          {/* Prompt 1 */}
          <div>
            <span style={{ color: "#50fa7b", marginRight: 10 }}>❯ blog-api</span>
            <span>{typedCmd1}</span>
            {showCmd1Cursor && <BlinkingCursor />}
          </div>

          {/* Output 1 */}
          {showOutput1 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 2, paddingLeft: 4 }}>
              {frame >= getLine1ShowFrame(0) && (
                <div style={{ color: "#50fa7b", fontWeight: "bold", margin: "4px 0" }}>
                  📦 Creating module: users
                </div>
              )}
              {frame >= getLine1ShowFrame(1) && (
                <div>
                  <span style={{ color: "#50fa7b", marginRight: 8 }}>✓</span>
                  <span style={{ color: "#6272a4" }}>Created  </span>
                  <span style={{ color: "#f8f8f2" }}>modules/users/__init__.py</span>
                </div>
              )}
              {frame >= getLine1ShowFrame(2) && (
                <div>
                  <span style={{ color: "#50fa7b", marginRight: 8 }}>✓</span>
                  <span style={{ color: "#6272a4" }}>Created  </span>
                  <span style={{ color: "#f8f8f2" }}>modules/users/manifest.py</span>
                </div>
              )}
              {frame >= getLine1ShowFrame(3) && (
                <div>
                  <span style={{ color: "#50fa7b", marginRight: 8 }}>✓</span>
                  <span style={{ color: "#6272a4" }}>Created  </span>
                  <span style={{ color: "#f8f8f2" }}>modules/users/blueprints.py</span>
                </div>
              )}
              {frame >= getLine1ShowFrame(4) && (
                <div>
                  <span style={{ color: "#50fa7b", marginRight: 8 }}>✓</span>
                  <span style={{ color: "#6272a4" }}>Created  </span>
                  <span style={{ color: "#f8f8f2" }}>modules/users/controllers.py</span>
                </div>
              )}
              {frame >= getLine1ShowFrame(5) && (
                <div>
                  <span style={{ color: "#50fa7b", marginRight: 8 }}>✓</span>
                  <span style={{ color: "#6272a4" }}>Created  </span>
                  <span style={{ color: "#f8f8f2" }}>modules/users/services.py</span>
                </div>
              )}
              {frame >= getLine1ShowFrame(6) && (
                <div>
                  <span style={{ color: "#50fa7b", marginRight: 8 }}>✓</span>
                  <span style={{ color: "#6272a4" }}>Created  </span>
                  <span style={{ color: "#f8f8f2" }}>modules/users/faults.py</span>
                </div>
              )}
              {frame >= getLine1ShowFrame(7) && (
                <div>
                  <span style={{ color: "#50fa7b", marginRight: 8 }}>✓</span>
                  <span style={{ color: "#6272a4" }}>Created  </span>
                  <span style={{ color: "#f8f8f2" }}>modules/users/models.py</span>
                </div>
              )}
              {frame >= getLine1ShowFrame(8) && (
                <div style={{ color: "#f8f8f2", marginTop: 4 }}>
                  Module <span style={{ color: "#8be9fd" }}>users</span> is ready.
                </div>
              )}
            </div>
          )}

          {/* Prompt 2 */}
          {showPrompt2 && (
            <div style={{ marginTop: 12 }}>
              <span style={{ color: "#50fa7b", marginRight: 10 }}>❯ blog-api</span>
              <span>{typedCmd2}</span>
              {showCmd2Cursor && <BlinkingCursor />}
            </div>
          )}

          {/* Output 2 */}
          {showOutput2 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 2, paddingLeft: 4 }}>
              {frame >= getLine2ShowFrame(0) && (
                <div style={{ color: "#50fa7b", fontWeight: "bold", margin: "4px 0" }}>
                  📦 Creating module: posts
                </div>
              )}
              {frame >= getLine2ShowFrame(1) && (
                <div>
                  <span style={{ color: "#50fa7b", marginRight: 8 }}>✓</span>
                  <span style={{ color: "#6272a4" }}>Created  </span>
                  <span style={{ color: "#f8f8f2" }}>modules/posts/__init__.py</span>
                </div>
              )}
              {frame >= getLine2ShowFrame(2) && (
                <div>
                  <span style={{ color: "#50fa7b", marginRight: 8 }}>✓</span>
                  <span style={{ color: "#6272a4" }}>Created  </span>
                  <span style={{ color: "#f8f8f2" }}>modules/posts/manifest.py</span>
                </div>
              )}
              {frame >= getLine2ShowFrame(3) && (
                <div>
                  <span style={{ color: "#50fa7b", marginRight: 8 }}>✓</span>
                  <span style={{ color: "#6272a4" }}>Created  </span>
                  <span style={{ color: "#f8f8f2" }}>modules/posts/blueprints.py</span>
                </div>
              )}
              {frame >= getLine2ShowFrame(4) && (
                <div>
                  <span style={{ color: "#50fa7b", marginRight: 8 }}>✓</span>
                  <span style={{ color: "#6272a4" }}>Created  </span>
                  <span style={{ color: "#f8f8f2" }}>modules/posts/controllers.py</span>
                </div>
              )}
              {frame >= getLine2ShowFrame(5) && (
                <div>
                  <span style={{ color: "#50fa7b", marginRight: 8 }}>✓</span>
                  <span style={{ color: "#6272a4" }}>Created  </span>
                  <span style={{ color: "#f8f8f2" }}>modules/posts/services.py</span>
                </div>
              )}
              {frame >= getLine2ShowFrame(6) && (
                <div>
                  <span style={{ color: "#50fa7b", marginRight: 8 }}>✓</span>
                  <span style={{ color: "#6272a4" }}>Created  </span>
                  <span style={{ color: "#f8f8f2" }}>modules/posts/faults.py</span>
                </div>
              )}
              {frame >= getLine2ShowFrame(7) && (
                <div>
                  <span style={{ color: "#50fa7b", marginRight: 8 }}>✓</span>
                  <span style={{ color: "#6272a4" }}>Created  </span>
                  <span style={{ color: "#f8f8f2" }}>modules/posts/models.py</span>
                </div>
              )}
              {frame >= getLine2ShowFrame(8) && (
                <div style={{ color: "#f8f8f2", marginTop: 4 }}>
                  Module <span style={{ color: "#8be9fd" }}>posts</span> is ready.
                </div>
              )}
            </div>
          )}

          {/* Final Prompt */}
          {showFinalPrompt && (
            <div style={{ marginTop: 12 }}>
              <span style={{ color: "#50fa7b", marginRight: 10 }}>❯ blog-api</span>
              {frame >= 440 && (Math.floor(frame / 10) % 2 === 0) && <BlinkingCursor />}
            </div>
          )}
        </TerminalWindow>
      </div>

      {/* Right Pane: Directory Tree View */}
      <div
        style={{
          flex: 4,
          backgroundColor: "#09090b", // Brand dark card background
          border: "1px solid #27272a",
          borderRadius: 12,
          padding: 24,
          color: "#e4e4e7",
          display: "flex",
          flexDirection: "column",
          fontFamily: interFontFamily,
          boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
          height: "100%",
          paddingBottom: 40,
          boxSizing: "border-box",
        }}
      >
        <div style={{ fontSize: 11, fontWeight: "bold", color: "#6272a4", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 16 }}>
          File System Structure
        </div>

        <div style={{ display: "flex", flex: 1, flexDirection: "column", gap: 6, overflowY: "auto" }}>
          {/* Root directory */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: "bold" }}>
            <MaterialFolderOpenIcon />
            <span style={{ fontSize: 15 }}>blog-api/</span>
          </div>

          {/* Directory listing tree nodes */}
          <div style={{ display: "flex", flexDirection: "column", gap: 4, paddingLeft: 16 }}>
            {treeNodes.map((file, idx) => {
              const isVisible = getFileVisible(file.createFrame);
              if (!isVisible) return null;

              const highlight = getFileHighlight(file.createFrame);
              return (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    fontSize: 13,
                    fontFamily: monoFontFamily,
                    color: "#f8f8f2",
                    padding: "2px 8px",
                    borderRadius: 4,
                    backgroundColor: highlight > 0 ? `rgba(80, 250, 123, ${highlight * 0.25})` : "transparent",
                    transition: "background-color 0.1s ease",
                  }}
                >
                  {file.icon}
                  <span>{file.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
