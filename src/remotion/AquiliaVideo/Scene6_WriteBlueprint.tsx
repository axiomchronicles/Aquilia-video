import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { VSCodeWindow, PythonEditorCode } from "./VSCode";
import { interFontFamily } from "./fonts";

export const Scene6_WriteBlueprint: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // TIMING MAP (relative to Scene 6 start - total 420 frames)
  // 0 - 20: Wait
  // 20 - 350: Typing code (0 to code.length)
  // 350 - 370: Save (dot disappears)
  // 370 - 420: Highlights (Spec + validation type annotations)

  const fullCode = `from aquilia import Blueprint


class CreatePostBlueprint(Blueprint):
    slug: str
    title: str
    body: str
    author: str
    published: bool = False

    class Spec:
        extra_fields = "reject"


class UpdatePostBlueprint(Blueprint):
    title: str | None = None
    body: str | None = None
    published: bool | None = None

    class Spec:
        extra_fields = "reject"
`;

  // Typing
  const typedLength = Math.floor(
    interpolate(frame, [20, 350], [0, fullCode.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const typedCode = fullCode.slice(0, typedLength);

  // Overlays (from frame 370)
  const showHighlights = frame >= 370;
  const highlightSpring = spring({
    frame: frame - 370,
    fps,
    config: { damping: 12 },
  });
  const highlightOpacity = interpolate(highlightSpring, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Camera Zoom Focus Animation
  // Zooms into "65% 35%" during typing (frame 20 to 350), zooms back out at 350.
  const isTyping = frame >= 20 && frame < 350;
  const zoomSpring = spring({
    frame: isTyping ? frame - 20 : frame - 350,
    fps,
    config: { damping: 15, stiffness: 100 },
  });
  
  const cameraScale = isTyping
    ? interpolate(zoomSpring, [0, 1], [1.0, 1.28], { extrapolateRight: "clamp" })
    : interpolate(zoomSpring, [0, 1], [1.28, 1.0], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#02040a", // Brand dark background
        padding: 50,
        transform: `scale(${cameraScale})`,
        transformOrigin: "65% 35%", // Focus on the code-writing cursor!
      }}
    >
      <VSCodeWindow
        activeFile="blueprints.py"
        tabs={["models.py", "blueprints.py"]}
        contextLabel="blueprints.py · Input validation & contracts"
      >
        <div style={{ flex: 1, display: "flex", flexDirection: "row", overflow: "hidden", position: "relative" }}>
          <PythonEditorCode typedCode={typedCode} />

          {/* Unsaved indicator (disappears at frame 350) */}
          {frame < 350 && (
            <div
              style={{
                position: "absolute",
                top: 13,
                left: 285, // Adjusted to fit activity bar (28px right)
                width: 8,
                height: 8,
                borderRadius: "50%",
                backgroundColor: "#22c55e", // Brand Green dot
                border: "1px solid #09090b",
                zIndex: 200,
              }}
            />
          )}

          {/* Underlines and Tooltips Overlay (visible starting frame 370) */}
          {showHighlights && (
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                pointerEvents: "none",
                opacity: highlightOpacity,
              }}
            >
              {/* Highlight 1: Spec (extra_fields = "reject") */}
              <div
                style={{
                  position: "absolute",
                  top: 244, // Aligned with line 11 class Spec: / line 12 extra_fields = "reject"
                  left: 105,
                  width: 350,
                  height: 46,
                  border: "1.5px dashed #ffb86c", // Dracula Orange border
                  backgroundColor: "rgba(255, 184, 108, 0.08)",
                  borderRadius: 4,
                }}
              />

              {/* Tooltip 1 */}
              <div
                style={{
                  position: "absolute",
                  top: 244,
                  left: 480,
                  backgroundColor: "#ffb86c",
                  color: "#282a36",
                  padding: "4px 10px",
                  borderRadius: 4,
                  fontFamily: interFontFamily,
                  fontSize: 12,
                  fontWeight: 600,
                  boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
                }}
              >
                Unknown payload fields are rejected at the boundary.
              </div>

              {/* Highlight 2: type annotations slug: str */}
              <div
                style={{
                  position: "absolute",
                  top: 110, // Aligned with line 5 slug: str
                  left: 105,
                  width: 350,
                  height: 112, // Wraps 5 lines (lines 5 to 9)
                  border: "1.5px dashed #50fa7b", // Dracula Green
                  backgroundColor: "rgba(80, 250, 123, 0.05)",
                  borderRadius: 4,
                }}
              />

              {/* Tooltip 2 */}
              <div
                style={{
                  position: "absolute",
                  top: 140,
                  left: 480,
                  backgroundColor: "#50fa7b",
                  color: "#282a36",
                  padding: "4px 10px",
                  borderRadius: 4,
                  fontFamily: interFontFamily,
                  fontSize: 12,
                  fontWeight: 600,
                  boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
                }}
              >
                Automatic type-validation on incoming JSON payloads.
              </div>
            </div>
          )}
        </div>
      </VSCodeWindow>
    </AbsoluteFill>
  );
};
