import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, staticFile } from "remotion";
import { VSCodeWindow, PythonEditorCode } from "./VSCode";
import { getTypedText, BlinkingCursor } from "./Terminal";
import { interFontFamily, monoFontFamily } from "./fonts";

export const Scene10_RunServer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // TIMING MAP (relative to Scene 10 start - total 420 frames)
  // 0 - 20: Wait
  // 20 - 70: Typing command (aq run)
  // 70 - 90: Wait
  // 90 - 200: Output streams in step-by-step
  // 200 - 260: Server is running (pulse local URL)
  // 260 - 420: Browser Mockup of welcoming landing page slides in

  const cmd = "aq run";
  const typedCmd = getTypedText(cmd, frame, 20, 50);
  const isTyping = frame >= 20 && frame < 70;
  const showCmdCursor = frame >= 0 && frame < 90 && !isTyping ? (Math.floor(frame / 10) % 2 === 0) : isTyping;

  const showOutput = frame >= 90;
  const getLineShowFrame = (index: number) => {
    const bases = [90, 105, 120, 135, 150, 165, 180];
    return bases[index] || 9999;
  };

  // URL pulsing animation
  const pulseVal = Math.sin(frame / 10) * 0.5 + 0.5;
  const urlColor = `rgba(80, 250, 123, ${0.8 + pulseVal * 0.2})`;

  const controllersCode = `from aquilia import Controller, GET, POST, PATCH, DELETE, RequestCtx, Response
# ... Controller endpoints wired ...
`;

  // Camera scale (1.0 -> 1.03)
  const cameraScale = interpolate(frame, [30, 420], [1.0, 1.03], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Browser mockup overlay animation starting at frame 260
  const showBrowser = frame >= 260;
  const browserSpring = spring({
    frame: frame - 260,
    fps,
    config: { damping: 14, stiffness: 100 },
  });
  const browserOpacity = interpolate(browserSpring, [0, 1], [0, 1], { extrapolateRight: "clamp" });
  const browserScale = interpolate(browserSpring, [0, 1], [0.93, 1], { extrapolateRight: "clamp" });

  const integratedTerminalContent = (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {/* Prompt */}
      <div>
        <span style={{ color: "#50fa7b", marginRight: 8 }}>❯ blog-api</span>
        <span>{typedCmd}</span>
        {showCmdCursor && <BlinkingCursor />}
      </div>

      {/* Streamed Output */}
      {showOutput && (
        <div style={{ display: "flex", flexDirection: "column", gap: 3, paddingLeft: 4, fontFamily: monoFontFamily, fontSize: 13, lineHeight: 1.4 }}>
          {frame >= getLineShowFrame(0) && (
            <div style={{ color: "#bd93f9", fontWeight: "bold" }}>
              🚀 Starting Aquilia Server v1.0.4...
            </div>
          )}

          {frame >= getLineShowFrame(1) && (
            <div>
              <span style={{ color: "#50fa7b", marginRight: 8 }}>✓</span>
              <span>Workspace loaded from: workspace.py</span>
            </div>
          )}

          {frame >= getLineShowFrame(2) && (
            <div>
              <span style={{ color: "#50fa7b", marginRight: 8 }}>✓</span>
              <span>Loaded environment config: BaseEnv</span>
            </div>
          )}

          {frame >= getLineShowFrame(3) && (
            <div>
              <span style={{ color: "#50fa7b", marginRight: 8 }}>✓</span>
              <span>Module "posts" discovered</span>
              <div style={{ color: "#6272a4", paddingLeft: 16 }}>
                ├─ Controllers: PostsController<br />
                ├─ Services: PostService<br />
                └─ Models: Post
              </div>
            </div>
          )}

          {frame >= getLineShowFrame(4) && (
            <div>
              <span style={{ color: "#50fa7b", marginRight: 8 }}>✓</span>
              <span>Middleware stack compiled (5 layers)</span>
            </div>
          )}

          {frame >= getLineShowFrame(5) && (
            <div>
              <span style={{ color: "#50fa7b", marginRight: 8 }}>✓</span>
              <span>DI container ready (6 providers)</span>
            </div>
          )}

          {/* Route Table */}
          {frame >= getLineShowFrame(6) && (
            <div style={{ color: "#f8f8f2", marginTop: 4, fontFamily: monoFontFamily }}>
              <span style={{ color: "#50fa7b" }}>✓</span> Routes compiled:<br />
              <div style={{ paddingLeft: 12, color: "#f8f8f2" }}>
                POST   <span style={{ color: "#50fa7b" }}>/posts/</span><br />
                GET    <span style={{ color: "#8be9fd" }}>/posts/</span><br />
                GET    <span style={{ color: "#8be9fd" }}>/posts/&lt;slug&gt;</span><br />
                PATCH  <span style={{ color: "#ffb86c" }}>/posts/&lt;slug&gt;</span><br />
                DELETE <span style={{ color: "#ff5555" }}>/posts/&lt;slug&gt;</span>
              </div>
            </div>
          )}

          {/* Server ready URL */}
          {frame >= getLineShowFrame(6) && (
            <div style={{ color: "#f8f8f2", fontWeight: "bold", marginTop: 8 }}>
              Serving on <span style={{ color: urlColor }}>http://127.0.0.1:8000</span>  (Press Ctrl+C to stop)
            </div>
          )}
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
        position: "relative",
      }}
    >
      <VSCodeWindow
        activeFile="controllers.py"
        tabs={["controllers.py"]}
        showBottomPanel={true}
        bottomPanelContent={integratedTerminalContent}
        contextLabel="STEP 5 · Start the server"
        sidebarWidth={280}
      >
        <PythonEditorCode typedCode={controllersCode} />
      </VSCodeWindow>

      {/* Floating browser mockup welcoming landing page (fades in at frame 260) */}
      {showBrowser && (
        <div
          style={{
            position: "absolute",
            top: "8%",
            left: "8%",
            width: "84%",
            height: "84%",
            backgroundColor: "#0d0e12",
            border: "1px solid #333",
            borderRadius: 12,
            boxShadow: "0 30px 70px rgba(0,0,0,0.6)",
            zIndex: 300,
            opacity: browserOpacity,
            transform: `scale(${browserScale})`,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          {/* Browser header */}
          <div
            style={{
              height: 38,
              backgroundColor: "#1c1c1c",
              borderBottom: "1px solid #333",
              display: "flex",
              alignItems: "center",
              paddingLeft: 16,
              gap: 16,
              userSelect: "none",
            }}
          >
            <div style={{ display: "flex", gap: 6 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#ff5555" }} />
              <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#f1fa8c" }} />
              <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#50fa7b" }} />
            </div>
            {/* URL input */}
            <div
              style={{
                flex: 1,
                maxWidth: 420,
                backgroundColor: "#0d0e12",
                border: "1px solid #2d2d2d",
                borderRadius: 4,
                padding: "3px 12px",
                fontFamily: monoFontFamily,
                fontSize: 11,
                color: "#8be9fd",
              }}
            >
              http://127.0.0.1:8000/
            </div>
          </div>

          {/* Landing page image */}
          <div style={{ flex: 1, position: "relative", backgroundColor: "#0b0c10" }}>
            <img
              src={staticFile("starter.png")}
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
              alt="Aquilia Welcoming Landing Page"
            />
            
            {/* Overlay instruction pill */}
            <div
              style={{
                position: "absolute",
                bottom: 24,
                left: "50%",
                transform: "translateX(-50%)",
                backgroundColor: "#22c55e",
                color: "#13131a",
                padding: "10px 24px",
                borderRadius: 24,
                fontFamily: interFontFamily,
                fontWeight: "bold",
                fontSize: 13,
                boxShadow: "0 10px 25px rgba(34, 197, 94, 0.4)",
                letterSpacing: "0.02em",
                zIndex: 310,
              }}
            >
              Open http://127.0.0.1:8000 in your browser to inspect the dev console.
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
