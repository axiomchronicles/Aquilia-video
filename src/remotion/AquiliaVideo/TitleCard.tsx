import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { interFontFamily } from "./fonts";

export const TitleCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // TIMING: Total 180 frames (3 seconds)
  // 0 - 30: Initial cursor blink
  // 30 - 80: Logo/text entrance animations
  // 150 - 180: Global fade out

  const cursorOpacity = frame < 30 ? (Math.floor(frame / 7) % 2 === 0 ? 1 : 0) : 0;

  const logoProgress = spring({
    frame: frame - 30,
    fps,
    config: { damping: 12 },
  });
  const logoScale = interpolate(logoProgress, [0, 1], [0.8, 1]);
  const logoOpacity = interpolate(logoProgress, [0, 1], [0, 1]);

  const titleProgress = spring({
    frame: frame - 45,
    fps,
    config: { damping: 14 },
  });
  const titleOpacity = interpolate(titleProgress, [0, 1], [0, 1]);
  const titleTranslateY = interpolate(titleProgress, [0, 1], [15, 0]);

  const subtitleProgress = spring({
    frame: frame - 55,
    fps,
    config: { damping: 16 },
  });
  const subtitleOpacity = interpolate(subtitleProgress, [0, 1], [0, 1]);
  const subtitleTranslateY = interpolate(subtitleProgress, [0, 1], [8, 0]);

  const sceneOpacity = interpolate(frame, [150, 180], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Dynamic zoom/camera move (scale 1.0 to 1.05)
  const cameraScale = interpolate(frame, [30, 180], [1.0, 1.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#02040a", // Brand dark background
        fontFamily: interFontFamily,
        opacity: sceneOpacity,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* 1. Initial blinking cursor */}
      {frame < 30 && (
        <div
          style={{
            width: 15,
            height: 30,
            backgroundColor: "#22c55e", // Aquilia Green
            opacity: cursorOpacity,
          }}
        />
      )}

      {/* 2. Main Logo & Text Group with Camera Scale */}
      {frame >= 30 && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
            transform: `scale(${cameraScale})`,
          }}
        >
          {/* Logo container */}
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
                height: 120,
                objectFit: "contain",
              }}
            />
          </div>

          {/* Title and Subtitle container */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
              textAlign: "center",
            }}
          >
            <h1
              style={{
                fontSize: 64,
                fontWeight: "bold",
                background: "linear-gradient(135deg, #ffffff 0%, #22c55e 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
                opacity: titleOpacity,
                translate: `0px ${titleTranslateY}px`,
                margin: 0,
                letterSpacing: "-0.03em",
              }}
            >
              aquilia
            </h1>
            <p
              style={{
                fontSize: 20,
                color: "#a1a1aa", // Soft white/zinc subtext
                opacity: subtitleOpacity,
                translate: `0px ${subtitleTranslateY}px`,
                margin: 0,
                maxWidth: 600,
                lineHeight: 1.5,
              }}
            >
              The Python framework for teams building production APIs.
            </p>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
