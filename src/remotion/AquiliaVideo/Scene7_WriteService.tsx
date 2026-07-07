import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { VSCodeWindow, PythonEditorCode } from "./VSCode";
import { interFontFamily } from "./fonts";

export const Scene7_WriteService: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // TIMING MAP (relative to Scene 7 start - total 480 frames)
  // 0 - 20: Wait
  // 20 - 410: Typing code (0 to code.length)
  // 410 - 430: Save (dot disappears)
  // 430 - 480: Highlights (@service + Async ORM methods)

  const fullCode = `from aquilia.di import service
from .models import Post


@service(scope="app")
class PostService:

    async def list_posts(self) -> list:
        return await Post.objects.all()

    async def get_post(self, slug: str) -> Post | None:
        return await Post.objects.filter(slug=slug).first()

    async def create_post(self, data: dict) -> Post:
        return await Post.objects.create(**data)

    async def update_post(self, slug: str, changes: dict) -> Post | None:
        await Post.objects.filter(slug=slug).update(**changes)
        return await self.get_post(slug)

    async def delete_post(self, slug: str) -> dict:
        await Post.objects.filter(slug=slug).delete()
        return {"deleted": slug}
`;

  // Typing
  const typedLength = Math.floor(
    interpolate(frame, [20, 410], [0, fullCode.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const typedCode = fullCode.slice(0, typedLength);

  // Overlays (from frame 430)
  const showHighlights = frame >= 430;
  const highlightSpring = spring({
    frame: frame - 430,
    fps,
    config: { damping: 12 },
  });
  const highlightOpacity = interpolate(highlightSpring, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Camera Zoom Focus Animation
  // Zooms into "65% 35%" during typing (frame 20 to 410), zooms back out at 410.
  const isTyping = frame >= 20 && frame < 410;
  const zoomSpring = spring({
    frame: isTyping ? frame - 20 : frame - 410,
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
        activeFile="services.py"
        tabs={["models.py", "blueprints.py", "services.py"]}
        contextLabel="services.py · Core business logic"
      >
        <div style={{ flex: 1, display: "flex", flexDirection: "row", overflow: "hidden", position: "relative" }}>
          <PythonEditorCode typedCode={typedCode} />

          {/* Unsaved indicator active dot */}
          {frame < 410 && (
            <div
              style={{
                position: "absolute",
                top: 13,
                left: 395, // Adjusted to fit activity bar (28px right)
                width: 8,
                height: 8,
                borderRadius: "50%",
                backgroundColor: "#22c55e", // Brand Green dot
                border: "1px solid #09090b",
                zIndex: 200,
              }}
            />
          )}

          {/* Highlight overlays (starts at frame 430) */}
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
              {/* Highlight 1: @service decorator */}
              <div
                style={{
                  position: "absolute",
                  top: 110, // Aligned with line 5 @service(scope="app")
                  left: 80,
                  width: 260,
                  height: 24,
                  border: "1.5px dashed #50fa7b",
                  backgroundColor: "rgba(80, 250, 123, 0.08)",
                  borderRadius: 4,
                }}
              />

              {/* Tooltip 1 */}
              <div
                style={{
                  position: "absolute",
                  top: 110,
                  left: 370,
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
                Auto-registered DI component with application scope.
              </div>

              {/* Highlight 2: ORM objects.all/filter */}
              <div
                style={{
                  position: "absolute",
                  top: 198, // Aligned with line 9 Post.objects.all()
                  left: 180,
                  width: 280,
                  height: 24,
                  border: "1.5px dashed #ffb86c",
                  backgroundColor: "rgba(255, 184, 108, 0.06)",
                  borderRadius: 4,
                }}
              />

              <div
                style={{
                  position: "absolute",
                  top: 266, // Aligned with line 12 Post.objects.filter(...)
                  left: 180,
                  width: 380,
                  height: 24,
                  border: "1.5px dashed #ffb86c",
                  backgroundColor: "rgba(255, 184, 108, 0.06)",
                  borderRadius: 4,
                }}
              />

              {/* Tooltip 2 */}
              <div
                style={{
                  position: "absolute",
                  top: 266,
                  left: 600,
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
                Fully async ORM QuerySets.
              </div>
            </div>
          )}
        </div>
      </VSCodeWindow>
    </AbsoluteFill>
  );
};
