import React from "react";
import { monoFontFamily } from "./fonts";

interface TerminalWindowProps {
  children: React.ReactNode;
  title?: string;
  width?: string | number;
  height?: string | number;
}

export const TerminalWindow: React.FC<TerminalWindowProps> = ({
  children,
  title = "zsh",
  width = "100%",
  height = "100%",
}) => {
  return (
    <div
      style={{
        width,
        height,
        backgroundColor: "#09090b", // Brand dark terminal background
        borderRadius: 12,
        border: "1px solid #27272a", // Brand border
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.7)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        fontFamily: monoFontFamily,
      }}
    >
      {/* Terminal Title Bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          height: 40,
          backgroundColor: "#0a0a0a", // Brand dark title bar
          paddingLeft: 16,
          paddingRight: 16,
          borderBottom: "1px solid #27272a",
          position: "relative",
          userSelect: "none",
        }}
      >
        {/* macOS Window Controls */}
        <div style={{ display: "flex", gap: 8 }}>
          <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#ef4444" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#fbbf24" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#22c55e" }} />
        </div>

        {/* Title */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            textAlign: "center",
            color: "#a1a1aa", // Brand text secondary
            fontSize: 13,
            fontWeight: 600,
          }}
        >
          {title}
        </div>
      </div>

      {/* Terminal Body */}
      <div
        style={{
          flex: 1,
          padding: 24,
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
          gap: 12,
          fontSize: 16,
          lineHeight: 1.6,
          color: "#e4e4e7", // Brand foreground
        }}
      >
        {children}
      </div>
    </div>
  );
};

export const getTypedText = (
  text: string,
  currentFrame: number,
  startFrame: number,
  duration: number
) => {
  if (currentFrame < startFrame) return "";
  if (currentFrame >= startFrame + duration) return text;
  const progress = (currentFrame - startFrame) / duration;
  const chars = Math.floor(text.length * progress);
  return text.slice(0, chars);
};

export const BlinkingCursor: React.FC = () => {
  return (
    <span
      style={{
        display: "inline-block",
        width: 8,
        height: 18,
        backgroundColor: "#e4e4e7", // Match brand foreground
        marginLeft: 4,
        verticalAlign: "middle",
      }}
    />
  );
};
