import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { VSCodeWindow, PythonEditorCode } from "./VSCode";
import { interFontFamily } from "./fonts";

export const Scene8_WriteController: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // TIMING MAP (relative to Scene 8 start - total 540 frames)
  // 0 - 20: Wait
  // 20 - 470: Typing code (0 to code.length)
  // 470 - 490: Save (dot disappears)
  // 490 - 540: Highlights (DI constructor + contract validation parameter)

  const fullCode = `from aquilia import Controller, GET, POST, PATCH, DELETE, RequestCtx, Response
from .blueprints import CreatePostBlueprint, UpdatePostBlueprint
from .services import PostService


class PostsController(Controller):
    prefix = "/posts"
    tags = ["posts"]

    def __init__(self, post_service: PostService = None):
        self.post_service = post_service or PostService()

    @GET("/")
    async def list_posts(self, ctx: RequestCtx):
        posts = await self.post_service.list_posts()
        return Response.json(posts)

    @POST("/")
    async def create_post(self, ctx: RequestCtx, data: CreatePostBlueprint):
        post = await self.post_service.create_post(data.to_dict())
        return Response.json(post, status=201)

    @GET("/<slug:str>")
    async def get_post(self, ctx: RequestCtx, slug: str):
        post = await self.post_service.get_post(slug)
        if not post:
            return Response.json({"error": "Not Found"}, status=404)
        return Response.json(post)

    @PATCH("/<slug:str>")
    async def update_post(self, ctx: RequestCtx, slug: str, data: UpdatePostBlueprint):
        post = await self.post_service.update_post(slug, data.to_dict())
        return Response.json(post)

    @DELETE("/<slug:str>")
    async def delete_post(self, ctx: RequestCtx, slug: str):
        res = await self.post_service.delete_post(slug)
        return Response.json(res)
`;

  // Typing
  const typedLength = Math.floor(
    interpolate(frame, [20, 470], [0, fullCode.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const typedCode = fullCode.slice(0, typedLength);

  // Overlays (from frame 490)
  const showHighlights = frame >= 490;
  const highlightSpring = spring({
    frame: frame - 490,
    fps,
    config: { damping: 12 },
  });
  const highlightOpacity = interpolate(highlightSpring, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Camera Zoom Focus Animation
  // Zooms into "65% 35%" during typing (frame 20 to 470), zooms back out at 470.
  const isTyping = frame >= 20 && frame < 470;
  const zoomSpring = spring({
    frame: isTyping ? frame - 20 : frame - 470,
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
        activeFile="controllers.py"
        tabs={["models.py", "blueprints.py", "services.py", "controllers.py"]}
        contextLabel="controllers.py · HTTP controllers & endpoints"
      >
        <div style={{ flex: 1, display: "flex", flexDirection: "row", overflow: "hidden", position: "relative" }}>
          <PythonEditorCode typedCode={typedCode} />

          {/* Unsaved indicator (disappears at frame 470) */}
          {frame < 470 && (
            <div
              style={{
                position: "absolute",
                top: 13,
                left: 520, // Adjusted for Activity bar (28px right)
                width: 8,
                height: 8,
                borderRadius: "50%",
                backgroundColor: "#22c55e", // Brand Green dot
                border: "1px solid #09090b",
                zIndex: 200,
              }}
            />
          )}

          {/* Highlights (starts at frame 490) */}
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
              {/* Highlight constructor injection */}
              <div
                style={{
                  position: "absolute",
                  top: 222, // Aligned with line 10 def __init__(self, post_service...)
                  left: 120,
                  width: 480,
                  height: 24,
                  border: "1.5px dashed #50fa7b", // Dracula Green
                  backgroundColor: "rgba(80, 250, 123, 0.08)",
                  borderRadius: 4,
                }}
              />

              {/* Floating label 1 */}
              <div
                style={{
                  position: "absolute",
                  top: 222,
                  left: 615,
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
                Dependencies autowired by signature.
              </div>

              {/* Highlight parameter schema validation */}
              <div
                style={{
                  position: "absolute",
                  top: 400, // Aligned with line 18 data: CreatePostBlueprint
                  left: 440,
                  width: 270,
                  height: 24,
                  border: "1.5px dashed #ffb86c", // Dracula Orange
                  backgroundColor: "rgba(255, 184, 108, 0.08)",
                  borderRadius: 4,
                }}
              />

              {/* Floating label 2 */}
              <div
                style={{
                  position: "absolute",
                  top: 400,
                  left: 725,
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
                Direct contract validation parameters.
              </div>
            </div>
          )}
        </div>
      </VSCodeWindow>
    </AbsoluteFill>
  );
};
