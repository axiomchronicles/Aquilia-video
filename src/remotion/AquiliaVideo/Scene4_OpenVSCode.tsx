import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { TerminalWindow, getTypedText, BlinkingCursor } from "./Terminal";
import { VSCodeWindow, PythonEditorCode } from "./VSCode";
import { interFontFamily } from "./fonts";

export const Scene4_OpenVSCode: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // TIMING MAP (relative to Scene 4 start - total 300 frames)
  // 0 - 20: Terminal blinks
  // 20 - 55: Typing `code .`
  // 55 - 70: Wait
  // 70: VS Code fades in and scale up smoothly
  // 70 - 160: Display workspace.py
  // 160 - 200: Animate sidebar click (workspace.py -> models.py)
  // 200 - 300: Display empty models.py and show callout

  const cmd = "code .";
  const typedCmd = getTypedText(cmd, frame, 20, 35);
  const isTyping = frame >= 20 && frame < 55;
  const showTerminalCursor = frame >= 0 && frame < 70 && !isTyping ? (Math.floor(frame / 10) % 2 === 0) : isTyping;

  const showVSCode = frame >= 70;

  // VS Code transition (starts at frame 70)
  const vsCodeSpring = spring({
    frame: frame - 70,
    fps,
    config: { damping: 12 },
  });
  const vsCodeOpacity = interpolate(vsCodeSpring, [0, 1], [0, 1]);
  const vsCodeScale = interpolate(vsCodeSpring, [0, 1], [0.97, 1]);

  const activeFile = frame < 200 ? "workspace.py" : "models.py";
  const tabs = frame < 200 ? ["workspace.py"] : ["models.py"];

  // Official fluent builder code structure for workspace.py
  const workspaceCode = `# workspace.py
from aquilia import Workspace, Module
from aquilia import AquilaConfig, Secret, Env
from aquilia.integrations import (
    MiddlewareChain,
    DiIntegration,
    RegistryIntegration,
    RoutingIntegration,
    FaultHandlingIntegration,
    PatternsIntegration,
    DatabaseIntegration,
    CacheIntegration,
)

class BaseEnv(AquilaConfig):
    """Shared defaults — every environment inherits these."""
    env = "dev"

    class server(AquilaConfig.Server):
        host = "127.0.0.1"
        port = 8000
        workers = 1
        reload = True

workspace = (
    Workspace("my-api")
    .env_config(BaseEnv)
    .starter("starter")
    .middleware(MiddlewareChain.defaults())
    .integrate(DiIntegration(auto_wire=True))
    .integrate(RegistryIntegration())
    .integrate(RoutingIntegration(strict_matching=True))
    .integrate(FaultHandlingIntegration(default_strategy="propagate"))
    .integrate(PatternsIntegration())
    .integrate(DatabaseIntegration(url="sqlite:///db.sqlite3"))
    .integrate(CacheIntegration(backend="memory"))
)

__all__ = ["workspace"]
`;

  // Callout animation (appears from frame 220 onwards)
  const calloutSpring = spring({
    frame: frame - 220,
    fps,
    config: { damping: 12 },
  });
  const calloutOpacity = interpolate(calloutSpring, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const calloutTranslateY = interpolate(calloutSpring, [0, 1], [15, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Camera scale (1.0 -> 1.03)
  const cameraScale = interpolate(frame, [20, 300], [1.0, 1.03], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#02040a", // Brand dark background
        padding: 50,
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
        STEP 4 · OPEN WORKSPACE
      </div>

      {/* Terminal Window (Before code . executes) */}
      {!showVSCode && (
        <div style={{ width: "100%", height: "100%", paddingBottom: 60, boxSizing: "border-box" }}>
          <TerminalWindow title="Terminal · blog-api">
            <div>
              <span style={{ color: "#50fa7b", marginRight: 10 }}>❯ blog-api</span>
              <span>{typedCmd}</span>
              {showTerminalCursor && <BlinkingCursor />}
            </div>
          </TerminalWindow>
        </div>
      )}

      {/* VS Code Window (Fades/Scales in at frame 70) */}
      {showVSCode && (
        <div
          style={{
            width: "100%",
            height: "100%",
            opacity: vsCodeOpacity,
            scale: vsCodeScale,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <VSCodeWindow
            activeFile={activeFile}
            tabs={tabs}
            contextLabel={frame < 200 ? "workspace.py · Workspace registration" : "models.py · Empty model"}
          >
            {activeFile === "workspace.py" ? (
              <PythonEditorCode typedCode={workspaceCode} />
            ) : (
              <PythonEditorCode typedCode="" />
            )}
          </VSCodeWindow>

          {/* Floating visual overlay / callout (from frame 220 onwards) */}
          {frame >= 220 && (
            <div
              style={{
                position: "absolute",
                top: "40%",
                left: "40%",
                transform: "translate(-50%, -50%)",
                backgroundColor: "#0a0a0a", // Brand dark background
                border: "2px solid #22c55e", // Brand Green
                borderRadius: 16,
                padding: "24px 32px",
                color: "#e4e4e7",
                fontFamily: interFontFamily,
                opacity: calloutOpacity,
                translate: `0px ${calloutTranslateY}px`,
                boxShadow: "0 20px 45px rgba(0, 0, 0, 0.7)",
                zIndex: 100,
                maxWidth: 450,
              }}
            >
              <div style={{ color: "#22c55e", fontWeight: "bold", fontSize: 13, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>
                Developer Experience
              </div>
              <h2 style={{ fontSize: 24, fontWeight: "bold", margin: "0 0 12px 0", lineHeight: 1.2 }}>
                App modules with a clean defined structure.
              </h2>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 12px", fontSize: 13, fontFamily: "monospace", color: "#ffb86c" }}>
                <span>manifest.py</span>
                <span>blueprints.py</span>
                <span>controllers.py</span>
                <span>services.py</span>
                <span>models.py</span>
                <span>faults.py</span>
              </div>
            </div>
          )}
        </div>
      )}
    </AbsoluteFill>
  );
};
