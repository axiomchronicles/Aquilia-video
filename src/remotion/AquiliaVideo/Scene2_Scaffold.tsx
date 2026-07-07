import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { TerminalWindow, getTypedText, BlinkingCursor } from "./Terminal";
import { MaterialFolderIcon, MaterialFolderOpenIcon, MaterialPythonIcon, MaterialTextIcon, MaterialConfigIcon } from "./VSCode";
import { interFontFamily, monoFontFamily } from "./fonts";

export const Scene2_Scaffold: React.FC = () => {
  const frame = useCurrentFrame();

  // TIMING MAP (relative to Scene 2 start - total 480 frames)
  // 0 - 30: Empty prompt
  // 30 - 110: Typing command 1 (aq init workspace blog-api)
  // 110 - 130: Wait
  // 130 - 210: Output lines stream in
  // 210 - 250: Hold
  // 250 - 280: Prompt 2 appears
  // 280 - 330: Typing command 2 (cd blog-api)
  // 330 - 350: Wait
  // 350: Prompt changes to `❯ blog-api`
  // 350 - 480: Hold

  const cmd1 = "aq init workspace blog-api";
  const cmd2 = "cd blog-api";

  const typedCmd1 = getTypedText(cmd1, frame, 30, 80);
  const isTypingCmd1 = frame >= 30 && frame < 110;
  const showCmd1Cursor = frame >= 0 && frame < 130 && !isTypingCmd1 ? (Math.floor(frame / 10) % 2 === 0) : isTypingCmd1;

  const showOutput1 = frame >= 130;
  const getLineShowFrame = (index: number) => {
    const bases = [130, 136, 142, 148, 154, 160, 166, 172, 178, 190];
    return bases[index] || 9999;
  };

  const showPrompt2 = frame >= 250;
  const typedCmd2 = getTypedText(cmd2, frame, 280, 50);
  const isTypingCmd2 = frame >= 280 && frame < 330;
  const showCmd2Cursor = frame >= 250 && frame < 350 && !isTypingCmd2 ? (Math.floor(frame / 10) % 2 === 0) : isTypingCmd2;

  const showNewPrompt = frame >= 350;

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

  // Node maps for the material icon-based tree matching the official structure
  const treeFiles = [
    { name: "workspace.py", isDir: false, icon: <MaterialPythonIcon />, createFrame: getLineShowFrame(1) },
    { name: "starter.py", isDir: false, icon: <MaterialPythonIcon />, createFrame: getLineShowFrame(2) },
    { name: "modules/", isDir: true, icon: <MaterialFolderIcon />, createFrame: getLineShowFrame(3) },
    { name: "tests/", isDir: true, icon: <MaterialFolderOpenIcon />, createFrame: getLineShowFrame(4) },
    { name: "  ├── conftest.py", isDir: false, icon: <MaterialPythonIcon />, createFrame: getLineShowFrame(5) },
    { name: "  └── test_smoke.py", isDir: false, icon: <MaterialPythonIcon />, createFrame: getLineShowFrame(6) },
    { name: "requirements.txt", isDir: false, icon: <MaterialTextIcon />, createFrame: getLineShowFrame(7) },
    { name: ".env.example", isDir: false, icon: <MaterialConfigIcon />, createFrame: getLineShowFrame(8) },
    { name: "Makefile", isDir: false, icon: <MaterialConfigIcon />, createFrame: getLineShowFrame(8) },
  ];

  // Dynamic zoom/camera scale (scale 1.0 to 1.03)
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
        gap: 30,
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
        STEP 2 · CREATE WORKSPACE
      </div>

      {/* Left Pane: Terminal Window */}
      <div style={{ flex: 6, display: "flex", flexDirection: "column", height: "100%", paddingBottom: 40 }}>
        <TerminalWindow title="Terminal · blog-api">
          {/* Prompt 1 */}
          <div>
            <span style={{ color: "#50fa7b", marginRight: 10 }}>❯</span>
            <span>{typedCmd1}</span>
            {showCmd1Cursor && <BlinkingCursor />}
          </div>

          {/* Output 1 */}
          {showOutput1 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 2, paddingLeft: 4 }}>
              {frame >= getLineShowFrame(0) && (
                <div style={{ color: "#50fa7b", fontWeight: "bold", margin: "4px 0" }}>
                  🦅 Aquilia Workspace Initializer
                </div>
              )}
              {frame >= getLineShowFrame(1) && (
                <div>
                  <span style={{ color: "#50fa7b", marginRight: 8 }}>✓</span>
                  <span style={{ color: "#6272a4" }}>Created  </span>
                  <span style={{ color: "#f8f8f2" }}>blog-api/workspace.py</span>
                </div>
              )}
              {frame >= getLineShowFrame(2) && (
                <div>
                  <span style={{ color: "#50fa7b", marginRight: 8 }}>✓</span>
                  <span style={{ color: "#6272a4" }}>Created  </span>
                  <span style={{ color: "#f8f8f2" }}>blog-api/starter.py</span>
                </div>
              )}
              {frame >= getLineShowFrame(3) && (
                <div>
                  <span style={{ color: "#50fa7b", marginRight: 8 }}>✓</span>
                  <span style={{ color: "#6272a4" }}>Created  </span>
                  <span style={{ color: "#f8f8f2" }}>blog-api/modules/</span>
                </div>
              )}
              {frame >= getLineShowFrame(4) && (
                <div>
                  <span style={{ color: "#50fa7b", marginRight: 8 }}>✓</span>
                  <span style={{ color: "#6272a4" }}>Created  </span>
                  <span style={{ color: "#f8f8f2" }}>blog-api/tests/conftest.py</span>
                </div>
              )}
              {frame >= getLineShowFrame(5) && (
                <div>
                  <span style={{ color: "#50fa7b", marginRight: 8 }}>✓</span>
                  <span style={{ color: "#6272a4" }}>Created  </span>
                  <span style={{ color: "#f8f8f2" }}>blog-api/tests/test_smoke.py</span>
                </div>
              )}
              {frame >= getLineShowFrame(6) && (
                <div>
                  <span style={{ color: "#50fa7b", marginRight: 8 }}>✓</span>
                  <span style={{ color: "#6272a4" }}>Created  </span>
                  <span style={{ color: "#f8f8f2" }}>blog-api/requirements.txt</span>
                </div>
              )}
              {frame >= getLineShowFrame(7) && (
                <div>
                  <span style={{ color: "#50fa7b", marginRight: 8 }}>✓</span>
                  <span style={{ color: "#6272a4" }}>Created  </span>
                  <span style={{ color: "#f8f8f2" }}>blog-api/.env.example</span>
                </div>
              )}
              {frame >= getLineShowFrame(8) && (
                <div>
                  <span style={{ color: "#50fa7b", marginRight: 8 }}>✓</span>
                  <span style={{ color: "#6272a4" }}>Created  </span>
                  <span style={{ color: "#f8f8f2" }}>blog-api/Makefile</span>
                </div>
              )}
              {frame >= getLineShowFrame(9) && (
                <div style={{ color: "#f8f8f2", marginTop: 8 }}>
                  Workspace <span style={{ color: "#8be9fd" }}>blog-api</span> is ready. Run: <span style={{ color: "#50fa7b" }}>cd blog-api && aq run</span>
                </div>
              )}
            </div>
          )}

          {/* Prompt 2 / Navigation */}
          {showPrompt2 && (
            <div style={{ marginTop: 12 }}>
              <span style={{ color: "#50fa7b", marginRight: 10 }}>❯</span>
              <span>{typedCmd2}</span>
              {showCmd2Cursor && <BlinkingCursor />}
            </div>
          )}

          {/* Prompt 3 (New Active State) */}
          {showNewPrompt && (
            <div style={{ marginTop: 12 }}>
              <span style={{ color: "#50fa7b", marginRight: 10 }}>❯ blog-api</span>
              {frame >= 350 && (Math.floor(frame / 10) % 2 === 0) && <BlinkingCursor />}
            </div>
          )}
        </TerminalWindow>
      </div>

      {/* Right Pane: File System Structure (Visualizing the scaffolded directory structure) */}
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

        <div style={{ display: "flex", flex: 1, flexDirection: "column", gap: 8, overflowY: "auto" }}>
          {/* Root directory */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: "bold" }}>
            <MaterialFolderOpenIcon />
            <span style={{ fontSize: 15 }}>blog-api/</span>
          </div>

          {/* Files appearing as scaffold outputs stream */}
          <div style={{ display: "flex", flexDirection: "column", gap: 6, paddingLeft: 16 }}>
            {treeFiles.map((file, idx) => {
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
                    fontSize: 14,
                    fontFamily: monoFontFamily,
                    color: "#f8f8f2",
                    padding: "3px 8px",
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
