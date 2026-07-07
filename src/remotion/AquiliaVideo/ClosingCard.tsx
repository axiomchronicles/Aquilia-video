import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { interFontFamily } from "./fonts";

export const ClosingCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // TIMING: Total 180 frames (3 seconds)
  // 10 - 80: Entrance animations
  // 150 - 180: Final fade out

  const logoProgress = spring({
    frame: frame - 10,
    fps,
    config: { damping: 12 },
  });
  const logoOpacity = interpolate(logoProgress, [0, 1], [0, 1]);
  const logoScale = interpolate(logoProgress, [0, 1], [0.9, 1]);

  const tag1Progress = spring({
    frame: frame - 30,
    fps,
    config: { damping: 14 },
  });
  const tag1Opacity = interpolate(tag1Progress, [0, 1], [0, 1]);
  const tag1Translate = interpolate(tag1Progress, [0, 1], [15, 0]);

  const tag2Progress = spring({
    frame: frame - 45,
    fps,
    config: { damping: 14 },
  });
  const tag2Opacity = interpolate(tag2Progress, [0, 1], [0, 1]);
  const tag2Translate = interpolate(tag2Progress, [0, 1], [15, 0]);

  const urlProgress = spring({
    frame: frame - 60,
    fps,
    config: { damping: 16 },
  });
  const urlOpacity = interpolate(urlProgress, [0, 1], [0, 1]);
  const urlTranslate = interpolate(urlProgress, [0, 1], [10, 0]);

  const installProgress = spring({
    frame: frame - 75,
    fps,
    config: { damping: 16 },
  });
  const installOpacity = interpolate(installProgress, [0, 1], [0, 1]);
  const installTranslate = interpolate(installProgress, [0, 1], [10, 0]);

  const finalOpacity = interpolate(frame, [150, 180], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Dynamic zoom/camera move (scale 1.0 to 1.04)
  const cameraScale = interpolate(frame, [10, 180], [1.0, 1.04], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#02040a", // Brand dark background
        opacity: finalOpacity,
        fontFamily: interFontFamily,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: "#e4e4e7", // Brand primary text
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 32,
          transform: `scale(${cameraScale})`,
        }}
      >
        {/* Eagle Logo */}
        <div
          style={{
            opacity: logoOpacity,
            scale: logoScale,
            filter: "drop-shadow(0 4px 20px rgba(34, 197, 94, 0.25))",
          }}
        >
          <Img
            src={staticFile("logo.png")}
            style={{
              height: 100,
              objectFit: "contain",
            }}
          />
        </div>

        {/* Text Block */}
        <div style={{ textAlign: "center", display: "flex", flexDirection: "column", gap: 12 }}>
          <h2
            style={{
              fontSize: 48,
              fontWeight: "bold",
              margin: 0,
              letterSpacing: "-0.02em",
              background: "linear-gradient(135deg, #ffffff 0%, #22c55e 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              opacity: tag1Opacity,
              translate: `0px ${tag1Translate}px`,
            }}
          >
            Aquilia Framework
          </h2>
          <p
            style={{
              fontSize: 22,
              color: "#a1a1aa", // Soft white/zinc subtext
              margin: 0,
              opacity: tag2Opacity,
              translate: `0px ${tag2Translate}px`,
            }}
          >
            Zero-Boilerplate Python Backend APIs.
          </p>
        </div>

        {/* Action Callouts */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
            marginTop: 10,
          }}
        >
          {/* Docs site link */}
          <div
            style={{
              opacity: urlOpacity,
              translate: `0px ${urlTranslate}px`,
              fontSize: 24,
              fontWeight: 600,
              color: "#22c55e", // Aquilia Green
              letterSpacing: "-0.01em",
            }}
          >
            aquilia.tubox.cloud
          </div>

          {/* Installation snippet pill (Dracula Dark style) */}
          <div
            style={{
              opacity: installOpacity,
              translate: `0px ${installTranslate}px`,
              backgroundColor: "#0a0a0a", // Brand dark background
              border: "1px solid #27272a",
              borderRadius: 10,
              padding: "10px 24px",
              fontFamily: "monospace",
              fontSize: 16,
              display: "flex",
              alignItems: "center",
              gap: 12,
              boxShadow: "0 8px 24px rgba(0, 0, 0, 0.4)",
            }}
          >
            <span style={{ color: "#22c55e", fontWeight: "bold" }}>❯</span>
            <span style={{ color: "#e4e4e7" }}>pip install aquilia</span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
