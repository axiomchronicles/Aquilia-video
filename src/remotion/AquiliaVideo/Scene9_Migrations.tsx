import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { VSCodeWindow, PythonEditorCode, MaterialFolderIcon } from "./VSCode";
import { getTypedText, BlinkingCursor } from "./Terminal";
import { interFontFamily } from "./fonts";

export const Scene9_Migrations: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // TIMING MAP (relative to Scene 9 start - total 420 frames)
  // 0 - 20: Wait
  // 20 - 90: Typing command 1 (aq db makemigrations --app=posts)
  // 90 - 110: Wait
  // 110 - 170: Output 1 streams in
  // 170 - 220: Wait
  // 220 - 250: Prompt 2 appears
  // 250 - 320: Typing command 2 (aq db migrate)
  // 320 - 340: Wait
  // 340 - 390: Output 2 streams in
  // 390: Checkmark pulse and file-tree highlight
  // 390 - 420: Hold

  const cmd1 = "aq db makemigrations --app=posts";
  const cmd2 = "aq db migrate";

  const typedCmd1 = getTypedText(cmd1, frame, 20, 70);
  const isTypingCmd1 = frame >= 20 && frame < 90;
  const showCmd1Cursor = frame >= 0 && frame < 110 && !isTypingCmd1 ? (Math.floor(frame / 10) % 2 === 0) : isTypingCmd1;

  const showOutput1 = frame >= 110;
  const getLine1ShowFrame = (index: number) => {
    const bases = [110, 120, 130, 140];
    return bases[index] || 9999;
  };

  const showPrompt2 = frame >= 220;
  const typedCmd2 = getTypedText(cmd2, frame, 250, 70);
  const isTypingCmd2 = frame >= 250 && frame < 320;
  const showCmd2Cursor = frame >= 220 && frame < 340 && !isTypingCmd2 ? (Math.floor(frame / 10) % 2 === 0) : isTypingCmd2;

  const showOutput2 = frame >= 340;
  const getLine2ShowFrame = (index: number) => {
    const bases = [340, 350, 360, 375];
    return bases[index] || 9999;
  };

  const showFinalPrompt = frame >= 390;

  const checkmarkSpring = spring({
    frame: frame - 390,
    fps,
    config: { damping: 8 },
  });
  const checkmarkScale = interpolate(checkmarkSpring, [0, 1], [0.5, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const checkmarkOpacity = interpolate(checkmarkSpring, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const showMigrationInTree = frame >= 110;
  const migrationHighlight = frame >= 110 && frame < 150 ? interpolate(frame - 110, [0, 40], [1, 0]) : 0;

  const controllersCode = `from aquilia import Controller, GET, POST, PATCH, DELETE, RequestCtx, Response
# ... Controller endpoints wired ...
`;

  // Dynamic camera zoom (1.0 -> 1.03)
  const cameraScale = interpolate(frame, [20, 420], [1.0, 1.03], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const integratedTerminalContent = (
    <div style={{ color: "#f8f8f2", paddingLeft: 4, display: "flex", flexDirection: "column", gap: 4 }}>
      {/* Command 1 prompt & output */}
      <div>
        <span style={{ color: "#50fa7b", marginRight: 10 }}>❯ blog-api</span>
        <span>{typedCmd1}</span>
        {showCmd1Cursor && <BlinkingCursor />}
      </div>

      {showOutput1 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 2, paddingLeft: 12, marginTop: 4 }}>
          {frame >= getLine1ShowFrame(0) && (
            <div>
              <span style={{ color: "#50fa7b", marginRight: 8 }}>✓</span>
              <span style={{ color: "#6272a4" }}>Detected model: </span>
              <span style={{ color: "#f8f8f2", fontWeight: "bold" }}>Post (table: posts)</span>
            </div>
          )}
          {frame >= getLine1ShowFrame(1) && (
            <div>
              <span style={{ color: "#50fa7b", marginRight: 8 }}>✓</span>
              <span style={{ color: "#6272a4" }}>Generated: </span>
              <span style={{ color: "#ffb86c" }}>migrations/0001_create_posts.surp</span>
            </div>
          )}
          {frame >= getLine1ShowFrame(2) && (
            <div style={{ color: "#50fa7b", fontWeight: "bold", marginTop: 4 }}>
              1 migration created.
            </div>
          )}
        </div>
      )}

      {/* Command 2 prompt & output */}
      {showPrompt2 && (
        <div style={{ marginTop: 12 }}>
          <span style={{ color: "#50fa7b", marginRight: 10 }}>❯ blog-api</span>
          <span>{typedCmd2}</span>
          {showCmd2Cursor && <BlinkingCursor />}
        </div>
      )}

      {showOutput2 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 2, paddingLeft: 12, marginTop: 4 }}>
          {frame >= getLine2ShowFrame(0) && (
            <div style={{ color: "#6272a4" }}>Running migrations...</div>
          )}
          {frame >= getLine2ShowFrame(1) && (
            <div>
              <span style={{ color: "#50fa7b", marginRight: 8 }}>✓</span>
              <span style={{ color: "#f8f8f2" }}>0001_create_posts</span>
              <span style={{ color: "#6272a4" }}> — applied (12ms)</span>
            </div>
          )}
          {frame >= getLine2ShowFrame(2) && (
            <div style={{ color: "#50fa7b", fontWeight: "bold", marginTop: 4, display: "flex", alignItems: "center", gap: 6 }}>
              <span>All migrations up to date.</span>
              <span
                style={{
                  opacity: checkmarkOpacity,
                  scale: checkmarkScale,
                  display: "inline-block",
                  backgroundColor: "#50fa7b",
                  color: "#282a36",
                  width: 16,
                  height: 16,
                  borderRadius: "50%",
                  textAlign: "center",
                  fontSize: 10,
                  lineHeight: "16px",
                  fontWeight: "bold",
                }}
              >
                ✓
              </span>
            </div>
          )}
        </div>
      )}

      {/* Final Prompt */}
      {showFinalPrompt && (
        <div style={{ marginTop: 12 }}>
          <span style={{ color: "#50fa7b", marginRight: 10 }}>❯ blog-api</span>
          {frame >= 390 && (Math.floor(frame / 10) % 2 === 0) && <BlinkingCursor />}
        </div>
      )}
    </div>
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#02040a", // Brand dark background
        padding: 50,
        transform: `scale(${cameraScale})`,
      }}
    >
      <VSCodeWindow
        activeFile="controllers.py"
        tabs={["controllers.py"]}
        showBottomPanel={true}
        bottomPanelContent={integratedTerminalContent}
        contextLabel="STEP 4 · Run migrations"
        sidebarWidth={280}
      >
        <PythonEditorCode typedCode={controllersCode} />

        {/* Sidebar overlay custom file migrations explorer list (Dracula Theme) */}
        {showMigrationInTree && (
          <div
            style={{
              position: "absolute",
              top: 360,
              left: 20,
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontFamily: interFontFamily,
              fontSize: 13,
              zIndex: 300,
              backgroundColor: migrationHighlight > 0 ? `rgba(34, 197, 150, 0.15)` : "#0a0a0a",
              color: migrationHighlight > 0 ? "#22c55e" : "#e4e4e7",
              padding: "2px 6px",
              borderRadius: 4,
              border: "1px solid #27272a",
              fontWeight: 500,
              width: 250,
            }}
          >
            <MaterialFolderIcon />
            <span>migrations/</span>
            {migrationHighlight > 0 && (
              <span style={{ fontSize: 9, color: "#22c55e", marginLeft: 4, fontWeight: "bold" }}>[new]</span>
            )}
          </div>
        )}
      </VSCodeWindow>
    </AbsoluteFill>
  );
};
