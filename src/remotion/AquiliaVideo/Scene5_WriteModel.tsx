import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { VSCodeWindow, PythonEditorCode } from "./VSCode";
import { interFontFamily, monoFontFamily } from "./fonts";

export const Scene5_WriteModel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // TIMING MAP (relative to Scene 5 start - total 420 frames)
  // 0 - 20: Cursor blinks
  // 20 - 370: Typing code (0 to code.length)
  // 370 - 390: Wait, autocomplete popups complete
  // 390 - 420: Save (dot disappears) and hold

  const fullCode = `from aquilia.models import Model
from aquilia.models.fields import (
    AutoField,
    CharField,
    TextField,
    BooleanField,
    DateTimeField,
)


class Post(Model):
    table = "posts"

    id = AutoField(primary_key=True)
    slug = CharField(max_length=80, unique=True)
    title = CharField(max_length=200)
    body = TextField(blank=True, default="")
    author = CharField(max_length=100)
    published = BooleanField(default=False)
    created_at = DateTimeField(auto_now_add=True)
    updated_at = DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]
`;

  // Typing
  const typedLength = Math.floor(
    interpolate(frame, [20, 370], [0, fullCode.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const typedCode = fullCode.slice(0, typedLength);

  // Autocomplete popup frames relative to new timeline
  const showPylance1 = frame >= 120 && frame < 180;
  const showPylance2 = frame >= 220 && frame < 280;

  // Unsaved dot disappears at frame 390
  const tabDotVisible = frame < 390;

  // Camera Zoom Focus Animation
  // Zooms into "65% 35%" during typing (frame 20 to 370), zooms back out at 370.
  const isTyping = frame >= 20 && frame < 370;
  const zoomSpring = spring({
    frame: isTyping ? frame - 20 : frame - 370,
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
        activeFile="models.py"
        tabs={["models.py"]}
        contextLabel="models.py · Define the ORM schema"
      >
        <div style={{ flex: 1, display: "flex", flexDirection: "row", overflow: "hidden", position: "relative" }}>
          <PythonEditorCode typedCode={typedCode} />

          {/* Unsaved indicator active dot */}
          {tabDotVisible && (
            <div
              style={{
                position: "absolute",
                top: 13,
                left: 173, // Adjusted to fit the activity bar (28px right from before)
                width: 8,
                height: 8,
                borderRadius: "50%",
                backgroundColor: "#22c55e", // Brand Green dot
                border: "1px solid #09090b",
                zIndex: 200,
              }}
            />
          )}

          {/* Pylance Autocomplete Popup 1 (Brand Dark) */}
          {showPylance1 && (
            <div
              style={{
                position: "absolute",
                top: 240,
                left: 280,
                backgroundColor: "#0a0a0a", // Brand dark background
                border: "1px solid #27272a", // Brand border
                borderRadius: 6,
                padding: "8px 12px",
                width: 320,
                fontFamily: interFontFamily,
                fontSize: 12,
                color: "#e4e4e7", // Brand primary text
                boxShadow: "0 10px 30px rgba(0, 0, 0, 0.7)",
                zIndex: 100,
              }}
            >
              <div style={{ fontFamily: monoFontFamily, color: "#f59e0b", fontWeight: "bold", marginBottom: 4 }}>
                class CharField(max_length, unique=False)
              </div>
              <div style={{ color: "#71717a", lineHeight: 1.4 }}>
                A type-safe database character field mapping to a VARCHAR column. Handles boundary constraints.
              </div>
            </div>
          )}

          {/* Pylance Autocomplete Popup 2 (Brand Dark) */}
          {showPylance2 && (
            <div
              style={{
                position: "absolute",
                top: 290,
                left: 240,
                backgroundColor: "#0a0a0a",
                border: "1px solid #27272a",
                borderRadius: 6,
                padding: "8px 12px",
                width: 320,
                fontFamily: interFontFamily,
                fontSize: 12,
                color: "#e4e4e7",
                boxShadow: "0 10px 30px rgba(0, 0, 0, 0.7)",
                zIndex: 100,
              }}
            >
              <div style={{ fontFamily: monoFontFamily, color: "#f59e0b", fontWeight: "bold", marginBottom: 4 }}>
                class TextField()
              </div>
              <div style={{ color: "#71717a", lineHeight: 1.4 }}>
                A long-form text column. Fits arbitrary-length post bodies.
              </div>
            </div>
          )}
        </div>
      </VSCodeWindow>
    </AbsoluteFill>
  );
};
