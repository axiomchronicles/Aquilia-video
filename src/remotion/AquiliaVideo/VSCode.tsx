import React from "react";
import { interFontFamily, monoFontFamily } from "./fonts";

// Custom Material Icons as SVG (matching colors from screenshot 10.10.36 and 10.41.21)
export const MaterialFolderIcon: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="#a78bfa" style={{ minWidth: 16 }}>
    <path d="M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z" />
  </svg>
);

export const MaterialFolderOpenIcon: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="#a78bfa" style={{ minWidth: 16 }}>
    <path d="M20 6h-8l-2-2H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zM4 18V6h5.17l2 2H20v10H4z" />
  </svg>
);

// Monochrome grey python snake icon matching screenshot 10.41.21
export const MaterialPythonIcon: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" style={{ minWidth: 16 }}>
    <path fill="#71717a" d="M12.12 2c-3.1 0-2.9 1.34-2.9 1.34L9.24 5.3s-.08 1.15.93 1.15H14.1c1.23 0 2.2-1.04 2.2-2.2V2.85S16.3 2 13.2 2H12.12zM7.78 5.3a2.23 2.23 0 0 0-2.22 2.22v1.44s-.1 1.25 1.16 1.25H11c.96 0 .96.96.96.96v3.83s-.08 1.15 1.15 1.15h3.95s1.2 0 1.2-1.15v-1.92s.1-1.34-1.2-1.34H14.1s-.96 0-.96-.96V7.52s.1-2.22-2.2-2.22H7.78z" />
    <path fill="#a1a1aa" d="M11.88 22c3.1 0 2.9-1.34 2.9-1.34l.02-1.96s.08-1.15-.93-1.15H9.9c-1.23 0-2.2 1.04-2.2 2.2v1.4s-.04.85 3.06.85h1.12zm4.34-3.3a2.23 2.23 0 0 0 2.22-2.22v-1.44s.1-1.25-1.16-1.25H13c-.96 0-.96-.96-.96-.96v-3.83s.08-1.15-1.15-1.15H6.94s-1.2 0-1.2 1.15v1.92s-.1 1.34 1.2 1.34H9.9s.96 0 .96.96v3.83s-.1 2.22 2.2 2.22h3.16z" />
  </svg>
);

export const MaterialConfigIcon: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="#71717a" style={{ minWidth: 16 }}>
    <path d="M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l-.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z" />
  </svg>
);

export const MaterialGitIcon: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="#a1a1aa" style={{ minWidth: 16 }}>
    <circle cx="18" cy="18" r="3" />
    <circle cx="6" cy="6" r="3" />
    <circle cx="6" cy="18" r="3" />
    <path d="M6 9v6M6 12c4 0 7 2 12 6" stroke="currentColor" strokeWidth="2.5" fill="none" />
  </svg>
);

export const MaterialDocIcon: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="#22c55e" style={{ minWidth: 16 }}>
    <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" />
  </svg>
);

export const MaterialTextIcon: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="#a1a1aa" style={{ minWidth: 16 }}>
    <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" />
  </svg>
);

export const MaterialDbIcon: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="#22c55e" style={{ minWidth: 16 }}>
    <path d="M12 2C6.48 2 2 4.02 2 6.5v11c0 2.48 4.48 4.5 10 4.5s10-2.02 10-4.5v-11C22 4.02 17.52 2 12 2zm0 3c3.78 0 7 1.05 7 2.25S15.78 9.5 12 9.5 5 8.45 5 7.25 8.22 5 12 5zm0 13.5c-3.78 0-7-1.05-7-2.25v-2.18c1.82.96 4.3 1.43 7 1.43s5.18-.47 7-1.43v2.18c0 1.2-3.22 2.25-7 2.25zm0-4.5c-3.78 0-7-1.05-7-2.25V9.57c1.82.96 4.3 1.43 7 1.43s5.18-.47 7-1.43v2.18c0 1.2-3.22 2.25-7 2.25z" />
  </svg>
);

// SVGs for Activity Bar (VS Code left pane)
export const ActivityExplorerIcon: React.FC<{ active?: boolean }> = ({ active }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? "#e4e4e7" : "#71717a"} strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.16-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 00-3.375-3.375H12" />
  </svg>
);

export const ActivitySearchIcon: React.FC = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#71717a" strokeWidth="1.5">
    <circle cx="11" cy="11" r="8" />
    <path d="M21 21l-4.35-4.35" />
  </svg>
);

export const ActivityGitIcon: React.FC = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#71717a" strokeWidth="1.5">
    <circle cx="18" cy="18" r="3" />
    <circle cx="6" cy="6" r="3" />
    <circle cx="6" cy="18" r="3" />
    <path d="M6 9v6M9 6h5a3 3 0 0 1 3 3v6" />
  </svg>
);

export const ActivityDebugIcon: React.FC = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#71717a" strokeWidth="1.5">
    <rect x="6" y="6" width="12" height="12" rx="2" />
    <path d="M12 6v12M6 12h12" />
  </svg>
);

export const ActivityExtensionsIcon: React.FC = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#71717a" strokeWidth="1.5">
    <path d="M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm13-1l3 3-3 3" />
  </svg>
);

export const ActivityProfileIcon: React.FC = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#71717a" strokeWidth="1.5">
    <circle cx="12" cy="8" r="4" />
    <path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
  </svg>
);

export const ActivitySettingsIcon: React.FC = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#71717a" strokeWidth="1.5">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33M9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83" />
  </svg>
);

interface VSCodeWindowProps {
  activeFile: string;
  tabs: string[];
  children?: React.ReactNode;
  bottomPanelContent?: React.ReactNode;
  showBottomPanel?: boolean;
  contextLabel?: string;
  sidebarWidth?: number;
}

export const VSCodeWindow: React.FC<VSCodeWindowProps> = ({
  activeFile,
  tabs,
  children,
  bottomPanelContent,
  showBottomPanel = false,
  contextLabel,
  sidebarWidth = 240,
}) => {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        backgroundColor: "#030805", // Blend of green and black
        display: "flex",
        flexDirection: "column",
        border: "1px solid #14281c", // Green-black border
        borderRadius: 12,
        overflow: "hidden",
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.7)",
      }}
    >
      {/* VS Code Title Bar */}
      <div
        style={{
          height: 38,
          backgroundColor: "#0a0a0a", // --bg-surface
          borderBottom: "1px solid #27272a",
          display: "flex",
          alignItems: "center",
          paddingLeft: 16,
          paddingRight: 16,
          position: "relative",
          userSelect: "none",
        }}
      >
        {/* macOS Window Controls */}
        <div style={{ display: "flex", gap: 8, zIndex: 10 }}>
          <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#ef4444" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#fbbf24" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#22c55e" }} />
        </div>

        {/* Workspace Title */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            textAlign: "center",
            color: "#a1a1aa", // --text-secondary
            fontFamily: interFontFamily,
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          blog-api — {activeFile}
        </div>
      </div>

      {/* Main Container: Activity Bar + Sidebar + Editor Workspace */}
      <div style={{ flex: 1, display: "flex", flexDirection: "row", overflow: "hidden" }}>
        
        {/* 1. VS Code Left Activity Bar */}
        <div
          style={{
            width: 48,
            backgroundColor: "#02040a", // --bg-primary
            borderRight: "1px solid #27272a",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: 12,
            paddingBottom: 12,
            userSelect: "none",
          }}
        >
          {/* Top Icons */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20, alignItems: "center", width: "100%" }}>
            <div style={{ width: "100%", display: "flex", justifyContent: "center", position: "relative" }}>
              {/* Active Indicator bar */}
              <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 2, backgroundColor: "#e4e4e7" }} />
              <ActivityExplorerIcon active={true} />
            </div>
            <ActivitySearchIcon />
            <ActivityGitIcon />
            <ActivityDebugIcon />
            <ActivityExtensionsIcon />
          </div>

          {/* Bottom Icons */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "center" }}>
            <ActivityProfileIcon />
            <ActivitySettingsIcon />
          </div>
        </div>

        {/* 2. VS Code Sidebar (File Explorer) */}
        <div
          style={{
            width: sidebarWidth,
            backgroundColor: "#0a0a0a", // --bg-surface
            borderRight: "1px solid #27272a",
            display: "flex",
            flexDirection: "column",
            userSelect: "none",
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: "12px 20px 8px 20px",
              fontSize: 11,
              fontWeight: "bold",
              color: "#71717a", // --text-muted
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              fontFamily: interFontFamily,
            }}
          >
            Explorer: blog-api
          </div>

          {/* Directory Tree */}
          <div
            style={{
              flex: 1,
              paddingLeft: 12,
              paddingRight: 12,
              fontFamily: interFontFamily,
              fontSize: 13,
              color: "#e4e4e7", // --text-primary
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            {/* Root */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 600 }}>
              <MaterialFolderOpenIcon />
              <span>blog-api</span>
            </div>

            {/* Sub-items matching official layout */}
            <div style={{ display: "flex", flexDirection: "column", gap: 4, paddingLeft: 14 }}>
              
              {/* workspace.py */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  color: activeFile === "workspace.py" ? "#22c55e" : "#e4e4e7",
                  fontWeight: activeFile === "workspace.py" ? 600 : 400,
                  backgroundColor: activeFile === "workspace.py" ? "rgba(34, 197, 94, 0.1)" : "transparent",
                  padding: "2px 6px",
                  borderRadius: 4,
                }}
              >
                <MaterialPythonIcon />
                <span>workspace.py</span>
              </div>

              {/* starter.py */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  color: activeFile === "starter.py" ? "#22c55e" : "#e4e4e7",
                  fontWeight: activeFile === "starter.py" ? 600 : 400,
                  backgroundColor: activeFile === "starter.py" ? "rgba(34, 197, 94, 0.1)" : "transparent",
                  padding: "2px 6px",
                  borderRadius: 4,
                }}
              >
                <MaterialPythonIcon />
                <span>starter.py</span>
              </div>

              {/* Modules folder */}
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <MaterialFolderOpenIcon />
                  <span style={{ color: "#e4e4e7", fontWeight: 500 }}>modules</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 4, paddingLeft: 14, marginTop: 4 }}>
                  {/* Posts module */}
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <MaterialFolderOpenIcon />
                      <span style={{ color: "#e4e4e7", fontWeight: 500 }}>posts</span>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 4, paddingLeft: 14, marginTop: 4 }}>
                      {[
                        { name: "__init__.py", icon: <MaterialPythonIcon /> },
                        { name: "manifest.py", icon: <MaterialPythonIcon /> },
                        { name: "blueprints.py", icon: <MaterialPythonIcon /> },
                        { name: "controllers.py", icon: <MaterialPythonIcon /> },
                        { name: "services.py", icon: <MaterialPythonIcon /> },
                        { name: "faults.py", icon: <MaterialPythonIcon /> },
                        { name: "models.py", icon: <MaterialPythonIcon /> },
                      ].map((file) => {
                        const isActive = activeFile === file.name;
                        return (
                          <div
                            key={file.name}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 8,
                              color: isActive ? "#22c55e" : "#e4e4e7",
                              fontWeight: isActive ? 600 : 400,
                              backgroundColor: isActive ? "rgba(34, 197, 94, 0.1)" : "transparent",
                              padding: "2px 6px",
                              borderRadius: 4,
                            }}
                          >
                            {file.icon}
                            <span>{file.name}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Users module */}
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>
                    <MaterialFolderIcon />
                    <span>users</span>
                  </div>
                </div>
              </div>

              {/* tests/ folder */}
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <MaterialFolderOpenIcon />
                  <span>tests</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 4, paddingLeft: 14, marginTop: 4 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <MaterialPythonIcon />
                    <span>conftest.py</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <MaterialPythonIcon />
                    <span>test_smoke.py</span>
                  </div>
                </div>
              </div>

              {/* requirements.txt */}
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <MaterialTextIcon />
                <span>requirements.txt</span>
              </div>

              {/* .env.example */}
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <MaterialConfigIcon />
                <span>.env.example</span>
              </div>

              {/* Makefile */}
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <MaterialConfigIcon />
                <span>Makefile</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Editor Workspace */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {/* Tab Bar */}
          <div
            style={{
              height: 35,
              backgroundColor: "#030805",
              display: "flex",
              borderBottom: "1px solid #14281c",
            }}
          >
            {tabs.map((tab) => {
              const isActive = tab === activeFile;
              return (
                <div
                  key={tab}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    paddingLeft: 16,
                    paddingRight: 16,
                    backgroundColor: isActive ? "#06130b" : "#030805", // active vs inactive card
                    borderRight: "1px solid #14281c",
                    borderTop: isActive ? "2px solid #22c55e" : "2px solid transparent", // Aquilia Green top border
                    fontSize: 12,
                    fontFamily: interFontFamily,
                    color: isActive ? "#e4e4e7" : "#71717a",
                    fontWeight: isActive ? 600 : 400,
                    userSelect: "none",
                  }}
                >
                  <MaterialPythonIcon />
                  <span>{tab}</span>
                  {isActive && (
                    <div
                      style={{
                        width: 7,
                        height: 7,
                        borderRadius: "50%",
                        backgroundColor: "#22c55e", // Green unsaved dot
                        marginLeft: 4,
                      }}
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* Breadcrumbs Bar */}
          <div
            style={{
              height: 22,
              backgroundColor: "#030805", // blend
              borderBottom: "1px solid #14281c",
              display: "flex",
              alignItems: "center",
              paddingLeft: 16,
              fontSize: 11,
              fontFamily: interFontFamily,
              color: "#71717a",
              userSelect: "none",
            }}
          >
            <span>blog-api</span>
            <span style={{ margin: "0 6px" }}>&gt;</span>
            <span>modules</span>
            <span style={{ margin: "0 6px" }}>&gt;</span>
            <span>posts</span>
            <span style={{ margin: "0 6px" }}>&gt;</span>
            <span style={{ color: "#e4e4e7" }}>{activeFile}</span>
          </div>

          {/* Editor + Terminal Split */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", position: "relative" }}>
            {/* Editor Area */}
            <div style={{ flex: 1, display: "flex", flexDirection: "row", overflow: "hidden" }}>
              {children}
            </div>

            {/* Integrated Terminal Panel (Dracula Theme) */}
            {showBottomPanel && (
              <div
                style={{
                  height: 320,
                  backgroundColor: "#030805", // blend
                  borderTop: "2px solid #14281c",
                  display: "flex",
                  flexDirection: "column",
                  overflow: "hidden",
                }}
              >
                {/* Panel Title Bar */}
                <div
                  style={{
                    height: 35,
                    backgroundColor: "#06130b",
                    borderBottom: "1px solid #14281c",
                    paddingLeft: 16,
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    fontFamily: interFontFamily,
                    fontSize: 11,
                    fontWeight: "bold",
                    color: "#71717a",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  <span style={{ color: "#e4e4e7", borderBottom: "2px solid #22c55e", padding: "10px 0", cursor: "pointer" }}>
                    Terminal
                  </span>
                  <span style={{ cursor: "pointer" }}>Output</span>
                  <span style={{ cursor: "pointer" }}>Problems</span>
                  <span style={{ cursor: "pointer" }}>Debug Console</span>
                </div>

                {/* Panel Body */}
                <div
                  style={{
                    flex: 1,
                    padding: 16,
                    fontFamily: monoFontFamily,
                    fontSize: 14,
                    lineHeight: 1.5,
                    color: "#e4e4e7",
                    overflowY: "auto",
                  }}
                >
                  {bottomPanelContent}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 4. VS Code Status Bar (At the very bottom) */}
      <VSCodeStatusBar activeFile={activeFile} />

      {/* Context Label (Bottom-Left Pill) */}
      {contextLabel && (
        <div
          style={{
            position: "absolute",
            bottom: 40,
            left: sidebarWidth + 48 + 30,
            backgroundColor: "#0a0a0a",
            border: "1px solid #27272a",
            padding: "8px 16px",
            borderRadius: 20,
            color: "#e4e4e7",
            fontFamily: interFontFamily,
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: "0.05em",
            zIndex: 10,
            boxShadow: "0 4px 15px rgba(0, 0, 0, 0.7)",
          }}
        >
          {contextLabel}
        </div>
      )}
    </div>
  );
};

// VS Code Status Bar Component
export const VSCodeStatusBar: React.FC<{ activeFile: string }> = ({ activeFile }) => {
  const fileLang = activeFile.endsWith(".py")
    ? "Python"
    : activeFile.endsWith(".yaml") || activeFile.endsWith(".yml") || activeFile.endsWith(".txt")
    ? "YAML"
    : "Plain Text";

  return (
    <div
      style={{
        height: 22,
        backgroundColor: "#0a0a0a", // --bg-surface
        borderTop: "1px solid #27272a",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        paddingLeft: 12,
        paddingRight: 12,
        fontFamily: interFontFamily,
        fontSize: 11,
        color: "#71717a", // --text-muted
        userSelect: "none",
        zIndex: 5,
      }}
    >
      {/* Status Bar Left */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 4, color: "#22c55e" }}>
          {/* Git Branch Icon Representation */}
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <circle cx="18" cy="18" r="3" />
            <circle cx="6" cy="6" r="3" />
            <path d="M6 9v12M6 12c5 0 8 2 12 6" />
          </svg>
          <span style={{ fontWeight: "bold" }}>main*</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ color: "#ef4444" }}>✗ 0</span>
          <span style={{ color: "#fbbf24" }}>⚠ 0</span>
        </div>
      </div>

      {/* Status Bar Right */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span>Ln 174, Col 1</span>
        <span>Spaces: 4</span>
        <span>UTF-8</span>
        <span>LF</span>
        <span style={{ color: "#e4e4e7", fontWeight: "bold" }}>{fileLang}</span>
        <span style={{ color: "#22c55e" }}>Prettier</span>
      </div>
    </div>
  );
};

// VS Code Minimap Component (Displays mini syntax colored lines)
export const VSCodeMinimap: React.FC<{ code: string }> = ({ code }) => {
  const lines = code.split("\n");
  const maxLinesToShow = 140;

  return (
    <div
      style={{
        width: 65,
        height: "100%",
        backgroundColor: "transparent",
        borderLeft: "1px solid #14281c",
        padding: "8px 2px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        gap: 1.5,
        userSelect: "none",
        opacity: 0.35,
      }}
    >
      {lines.slice(0, maxLinesToShow).map((line, idx) => {
        const trimmed = line.trim();
        const indent = line.length - trimmed.length;
        if (!trimmed) {
          return <div key={idx} style={{ height: 2.5 }} />;
        }
        const tokens = tokenizePython(line);
        return (
          <div
            key={idx}
            style={{
              paddingLeft: indent * 1.5,
              display: "flex",
              gap: 1,
              height: 2.5,
            }}
          >
            {tokens.map((token, tIdx) => {
              let color = "#e4e4e7";
              if (token.type === "keyword") color = "#22c55e";
              else if (token.type === "decorator") color = "#22c55e";
              else if (token.type === "string") color = "#4ade80";
              else if (token.type === "comment") color = "#71717a";
              else if (token.type === "type") color = "#f59e0b";

              return (
                <div
                  key={tIdx}
                  style={{
                    width: Math.max(1.5, token.text.length * 0.6),
                    height: 1.5,
                    backgroundColor: color,
                    borderRadius: 0.5,
                  }}
                />
              );
            })}
          </div>
        );
      })}
    </div>
  );
};

// SYNTAX HIGHLIGHTER TYPE
interface Token {
  text: string;
  type: "keyword" | "decorator" | "string" | "comment" | "type" | "self" | "default";
}

export function tokenizePython(code: string): Token[] {
  const tokens: Token[] = [];
  
  // Custom regex mapping keywords, strings, decorators, comments, classes/types, self
  const regex = /(#.*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(@\w+)|(\b(?:from|import|class|def|as|async|await|return|if|not|in|is|and|or|None|True|False|try|except)\b)|(\bself\b)|(\b(?:[A-Z]\w+|PostService|PostsController|CreatePostBlueprint|UpdatePostBlueprint|RequestCtx|Response|Controller|GET|POST|PATCH|DELETE|Model|AutoField|CharField|TextField|BooleanField|DateTimeField)\b)|([a-zA-Z_]\w*|[^a-zA-Z_0-9\s"']+|\s+)/g;

  let match;
  while ((match = regex.exec(code)) !== null) {
    if (match[1]) {
      tokens.push({ text: match[1], type: "comment" });
    } else if (match[2]) {
      tokens.push({ text: match[2], type: "string" });
    } else if (match[3]) {
      tokens.push({ text: match[3], type: "decorator" });
    } else if (match[4]) {
      tokens.push({ text: match[4], type: "keyword" });
    } else if (match[5]) {
      tokens.push({ text: match[5], type: "self" });
    } else if (match[6]) {
      tokens.push({ text: match[6], type: "type" });
    } else {
      tokens.push({ text: match[7], type: "default" });
    }
  }
  return tokens;
}

export const PythonEditorCode: React.FC<{ typedCode: string }> = ({ typedCode }) => {
  const tokens = tokenizePython(typedCode);

  // Styled according to official branding sheet (screenshot 10.41.21)
  const getColor = (type: Token["type"]) => {
    switch (type) {
      case "keyword":
        return "#22c55e"; // --accent / Aquilia Green
      case "decorator":
        return "#22c55e"; // Green decorators
      case "string":
        return "#4ade80"; // Bright light-green strings
      case "comment":
        return "#71717a"; // --text-muted (gray)
      case "type":
        return "#f59e0b"; // Gold types and functions
      case "self":
        return "#f43f5e"; // Pink for self argument
      default:
        return "#e4e4e7"; // --text-primary (white/off-white)
    }
  };

  const getStyle = (type: Token["type"]): React.CSSProperties => {
    const style: React.CSSProperties = { color: getColor(type) };
    if (type === "comment") {
      style.fontStyle = "italic";
    }
    return style;
  };

  const lines = typedCode.split("\n");

  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "row",
        background: "radial-gradient(circle at 70% 30%, #061e0f 0%, #020603 100%)", // Blend of Aquilia Green and black
        overflow: "hidden",
      }}
    >
      {/* Editor Main Code Area */}
      <div
        style={{
          flex: 1,
          padding: 20,
          fontFamily: monoFontFamily,
          fontSize: 14,
          lineHeight: 1.6,
          color: "#e4e4e7",
          overflowY: "auto",
          display: "flex",
          flexDirection: "row",
        }}
      >
        {/* Line Numbers */}
        <div
          style={{
            width: 30,
            color: "#71717a", // --text-muted
            textAlign: "right",
            paddingRight: 12,
            userSelect: "none",
            borderRight: "1px solid #14281c", // Green-black border
            marginRight: 16,
          }}
        >
          {Array.from({ length: Math.max(1, lines.length) }).map((_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>

        {/* Code Tokens */}
        <div style={{ flex: 1, whiteSpace: "pre-wrap", wordBreak: "break-all" }}>
          {tokens.map((token, i) => (
            <span key={i} style={getStyle(token.type)}>
              {token.text}
            </span>
          ))}
          {/* Cursor */}
          <span
            style={{
              display: "inline-block",
              width: 7,
              height: 15,
              backgroundColor: "#e4e4e7",
              marginLeft: 2,
              verticalAlign: "middle",
            }}
          />
        </div>
      </div>

      {/* Editor Minimap (Displays on the right side) */}
      <VSCodeMinimap code={typedCode} />
    </div>
  );
};
