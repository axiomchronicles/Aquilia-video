import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { TerminalWindow, getTypedText, BlinkingCursor } from "./Terminal";
import { interFontFamily } from "./fonts";

export const Scene1_Install: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // TIMING MAP (relative to Scene 1 start - total 420 frames)
  // 0 - 30: Empty prompt
  // 30 - 90: Typing command 1 (pip install aquilia)
  // 90 - 110: Wait
  // 110 - 200: Output 1 streams in
  // 200 - 240: Wait
  // 240 - 280: Typing command 2 (aq --version)
  // 280 - 300: Wait
  // 300: Output 2 appears
  // 310: Callout fades in
  // 310 - 420: Hold

  const cmd1 = `pip install aquilia`;
  const cmd2 = `aq --version`;

  const typedCmd1 = getTypedText(cmd1, frame, 30, 60);
  const isTypingCmd1 = frame >= 30 && frame < 90;
  const showCmd1Cursor = frame >= 0 && frame < 110 && !isTypingCmd1 ? (Math.floor(frame / 10) % 2 === 0) : isTypingCmd1;

  const showOutput1 = frame >= 110;
  const output1Progress = showOutput1 ? Math.min(8, Math.floor((frame - 110) / 8)) : 0;

  const showPrompt2 = frame >= 240;
  const typedCmd2 = getTypedText(cmd2, frame, 240, 40);
  const isTypingCmd2 = frame >= 240 && frame < 280;
  const showCmd2Cursor = frame >= 240 && frame < 300 && !isTypingCmd2 ? (Math.floor(frame / 10) % 2 === 0) : isTypingCmd2;

  const showOutput2 = frame >= 300;

  const calloutSpring = spring({
    frame: frame - 310,
    fps,
    config: { damping: 12 },
  });
  const calloutOpacity = interpolate(calloutSpring, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const calloutScale = interpolate(calloutSpring, [0, 1], [0.8, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const sceneOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Dynamic camera zoom effect (scale 1.0 to 1.03)
  const cameraScale = interpolate(frame, [30, 420], [1.0, 1.03], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#02040a", // Brand dark background
        padding: 50,
        opacity: sceneOpacity,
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
        STEP 1 · INSTALLATION
      </div>

      {/* Main Terminal Window */}
      <div style={{ width: "100%", height: "100%", paddingBottom: 60, boxSizing: "border-box" }}>
        <TerminalWindow title="Terminal · zsh">
          {/* Prompt 1 */}
          <div>
            <span style={{ color: "#50fa7b", marginRight: 10 }}>❯</span>
            <span>{typedCmd1}</span>
            {showCmd1Cursor && <BlinkingCursor />}
          </div>

          {/* Pip install outputs */}
          {showOutput1 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 2, paddingLeft: 4 }}>
              {output1Progress >= 0 && (
                <div style={{ color: "#8be9fd" }}>Collecting aquilia</div>
              )}
              {output1Progress >= 1 && (
                <div style={{ color: "#6272a4" }}>
                  Downloading aquilia-1.0.4-py3-none-any.whl (184 kB)
                </div>
              )}
              {output1Progress >= 2 && (
                <div style={{ color: "#8be9fd" }}>
                  Collecting click&gt;=8.1.0<br />
                  Collecting uvicorn&gt;=0.30.0<br />
                  Collecting jinja2&gt;=3.1.0<br />
                  Collecting markupsafe&gt;=2.1.0
                </div>
              )}
              {output1Progress >= 3 && (
                <div style={{ color: "#6272a4" }}>
                  Downloading click-8.1.7-py3-none-any.whl (97 kB)<br />
                  Downloading uvicorn-0.30.1-py3-none-any.whl (62 kB)
                </div>
              )}
              {output1Progress >= 4 && (
                <div style={{ color: "#6272a4" }}>
                  Installing collected packages: click, markupsafe, jinja2, uvicorn, aquilia
                </div>
              )}
              {output1Progress >= 5 && (
                <div style={{ color: "#50fa7b", fontWeight: "bold" }}>
                  Successfully installed aquilia-1.0.4
                </div>
              )}
            </div>
          )}

          {/* Prompt 2 */}
          {showPrompt2 && (
            <div style={{ marginTop: 12 }}>
              <span style={{ color: "#50fa7b", marginRight: 10 }}>❯</span>
              <span>{typedCmd2}</span>
              {showCmd2Cursor && <BlinkingCursor />}
            </div>
          )}

          {/* Version Check output */}
          {showOutput2 && (
            <div style={{ color: "#f1fa8c", fontWeight: "bold" }}>
              Aquilia CLI v1.0.4
            </div>
          )}
        </TerminalWindow>
      </div>

      {/* Floating Info Callout (Bottom-Right) */}
      {frame >= 310 && (
        <div
          style={{
            position: "absolute",
            bottom: 120,
            right: 80,
            backgroundColor: "#0a0a0a",
            border: "2px solid #22c55e", // Brand Green border
            borderRadius: 16,
            padding: "24px 32px",
            color: "#e4e4e7",
            fontFamily: interFontFamily,
            opacity: calloutOpacity,
            transform: `scale(${calloutScale})`,
            boxShadow: "0 20px 40px -10px rgba(0, 0, 0, 0.7), 0 5px 15px rgba(0, 0, 0, 0.3)",
            zIndex: 100,
            maxWidth: 360,
          }}
        >
          <div style={{ color: "#50fa7b", fontWeight: "bold", fontSize: 13, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>
            Async-Native ORM & DI
          </div>
          <h3 style={{ fontSize: 20, fontWeight: "bold", margin: "0 0 10px 0", lineHeight: 1.2 }}>
            Zero-boilerplate python backend
          </h3>
          <p style={{ fontSize: 13, color: "#6272a4", margin: 0, lineHeight: 1.4 }}>
            Includes async ORM, automatic manifests routing, and scoped dependency injection.
          </p>
        </div>
      )}
    </AbsoluteFill>
  );
};
