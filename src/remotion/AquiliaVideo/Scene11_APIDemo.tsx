import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { interFontFamily, monoFontFamily } from "./fonts";

// Colorized JSON line-by-line renderer with numbers and syntax styling
const renderColorizedJSON = (json: string, highlightLine?: number) => {
  if (!json) return null;
  const lines = json.split("\n");
  return (
    <div style={{ display: "flex", width: "100%", height: "100%" }}>
      {/* Line numbers column */}
      <div
        style={{
          width: 25,
          color: "#71717a",
          textAlign: "right",
          paddingRight: 10,
          borderRight: "1px solid #27272a",
          marginRight: 12,
          userSelect: "none",
        }}
      >
        {lines.map((_, i) => (
          <div key={i} style={{ height: 20, fontSize: 12 }}>{i + 1}</div>
        ))}
      </div>
      {/* Code content column */}
      <div style={{ flex: 1, whiteSpace: "pre", color: "#f8f8f2", fontSize: 12, fontFamily: monoFontFamily }}>
        {lines.map((line, i) => {
          const isHighlighted = highlightLine !== undefined && i === highlightLine;
          
          const escapeHtml = (str: string) => str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
          let html = escapeHtml(line);
          
          // Colorizing keys, string values, booleans, and integers
          html = html
            .replace(/(&quot;[a-zA-Z0-9_]+&quot;)\s*:/g, '<span style="color:#8be9fd">$1</span>:')
            .replace(/(:\s*)(&quot;[^&]*&quot;)/g, '$1<span style="color:#f1fa8c">$2</span>')
            .replace(/(:\s*)(\b(true|false|null)\b)/g, '$1<span style="color:#ff79c6">$2</span>')
            .replace(/(:\s*)(\b[0-9]+\b)/g, '$1<span style="color:#bd93f9">$2</span>');

          return (
            <div
              key={i}
              style={{
                height: 20,
                backgroundColor: isHighlighted ? "rgba(255, 184, 108, 0.15)" : "transparent",
                color: isHighlighted ? "#ffb86c" : "inherit",
                padding: isHighlighted ? "0 4px" : "0",
                borderRadius: isHighlighted ? 2 : 0,
              }}
              dangerouslySetInnerHTML={{ __html: html || " " }}
            />
          );
        })}
      </div>
    </div>
  );
};

export const Scene11_APIDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // TIMING MAP (relative to Scene 11 start - total 660 frames)
  // Request 1 (POST posts/): frame 0 to 165 (2.75s)
  // Request 2 (GET posts/): frame 165 to 330 (2.75s)
  // Request 3 (PATCH posts/hello-aquilia): frame 330 to 495 (2.75s)
  // Request 4 (POST validation error): frame 495 to 660 (2.75s)

  let reqIndex = 0;
  let relFrame = frame;

  if (frame >= 495) {
    reqIndex = 3;
    relFrame = frame - 495;
  } else if (frame >= 330) {
    reqIndex = 2;
    relFrame = frame - 330;
  } else if (frame >= 165) {
    reqIndex = 1;
    relFrame = frame - 165;
  }

  // Button click at frame 40 of each request
  const isClicked = relFrame >= 40;
  const clickSpring = spring({
    frame: relFrame - 40,
    fps,
    config: { damping: 8, stiffness: 220 },
  });
  const btnScale = isClicked ? interpolate(clickSpring, [0, 0.5, 1], [1, 0.9, 1]) : 1;

  // Response panel display frame
  const showResponse = relFrame >= 45;

  // Requests configurations
  const requests = [
    {
      method: "POST",
      url: "http://127.0.0.1:8000/posts/",
      methodColor: "#50fa7b", // Dracula Green
      bgBadge: "rgba(80, 250, 123, 0.15)",
      borderBadge: "rgba(80, 250, 123, 0.3)",
      body: `{
  "slug": "hello-aquilia",
  "title": "Hello from Aquilia",
  "body": "This API was built in under 4 minutes.",
  "author": "dev@example.com"
}`,
      status: "201 Created",
      statusColor: "#50fa7b",
      time: "14ms",
      size: "385 B",
      response: `{
  "id": 1,
  "slug": "hello-aquilia",
  "title": "Hello from Aquilia",
  "body": "This API was built in under 4 minutes.",
  "author": "dev@example.com",
  "published": false,
  "created_at": "2026-07-04T08:00:00Z",
  "updated_at": "2026-07-04T08:00:00Z"
}`,
      log: `INFO:     127.0.0.1:54321 - "POST /posts/ HTTP/1.1" 201 Created`,
    },
    {
      method: "GET",
      url: "http://127.0.0.1:8000/posts/",
      methodColor: "#8be9fd", // Dracula Cyan
      bgBadge: "rgba(139, 233, 253, 0.15)",
      borderBadge: "rgba(139, 233, 253, 0.3)",
      body: "",
      status: "200 OK",
      statusColor: "#50fa7b",
      time: "8ms",
      size: "405 B",
      response: `[
  {
    "id": 1,
    "slug": "hello-aquilia",
    "title": "Hello from Aquilia",
    "body": "This API was built in under 4 minutes.",
    "author": "dev@example.com",
    "published": false,
    "created_at": "2026-07-04T08:00:00Z",
    "updated_at": "2026-07-04T08:00:00Z"
  }
]`,
      log: `INFO:     127.0.0.1:54321 - "GET /posts/ HTTP/1.1" 200 OK`,
    },
    {
      method: "PATCH",
      url: "http://127.0.0.1:8000/posts/hello-aquilia",
      methodColor: "#ffb86c", // Dracula Orange
      bgBadge: "rgba(255, 184, 108, 0.15)",
      borderBadge: "rgba(255, 184, 108, 0.3)",
      body: `{ "published": true }`,
      status: "200 OK",
      statusColor: "#50fa7b",
      time: "12ms",
      size: "389 B",
      response: `{
  "id": 1,
  "slug": "hello-aquilia",
  "title": "Hello from Aquilia",
  "body": "This API was built in under 4 minutes.",
  "author": "dev@example.com",
  "published": true,
  "created_at": "2026-07-04T08:00:00Z",
  "updated_at": "2026-07-04T08:05:12Z"
}`,
      log: `INFO:     127.0.0.1:54321 - "PATCH /posts/hello-aquilia HTTP/1.1" 200 OK`,
    },
    {
      method: "POST",
      url: "http://127.0.0.1:8000/posts/",
      methodColor: "#50fa7b",
      bgBadge: "rgba(80, 250, 123, 0.15)",
      borderBadge: "rgba(80, 250, 123, 0.3)",
      body: `{
  "slug": "hello-aquilia",
  "title": "Hello from Aquilia",
  "extra_payload": "injection"
}`,
      status: "422 Unprocessable Entity",
      statusColor: "#ff5555", // Dracula Red
      time: "5ms",
      size: "185 B",
      response: `{
  "error": "ValidationError",
  "domain": "POSTS",
  "fields": {
    "body": "This field is required.",
    "author": "This field is required.",
    "extra_payload": "Extra fields are rejected."
  }
}`,
      log: `INFO:     127.0.0.1:54321 - "POST /posts/ HTTP/1.1" 422 Unprocessable Entity`,
    },
  ];

  const currentReq = requests[reqIndex];

  // Tooltip for 422 validation error
  const showValidationTooltip = reqIndex === 3 && relFrame >= 60;
  const tooltipSpring = spring({
    frame: relFrame - 60,
    fps,
    config: { damping: 12 },
  });
  const tooltipOpacity = interpolate(tooltipSpring, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tooltipTranslate = interpolate(tooltipSpring, [0, 1], [15, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Camera scale (1.0 -> 1.03)
  const cameraScale = interpolate(frame, [30, 660], [1.0, 1.03], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#02040a", // Brand dark background
        padding: 50,
        display: "flex",
        flexDirection: "row",
        gap: 32,
        transform: `scale(${cameraScale})`,
      }}
    >
      {/* Context Label */}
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
        STEP 6 · TEST THE API
      </div>

      {/* Left Column: API Client Window (Bruno Style, matched to screenshot 10.15.42) */}
      <div
        style={{
          flex: 6,
          backgroundColor: "#1c1c1c", // Dark slate background matching Bruno
          border: "1px solid #333",
          borderRadius: 12,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
          height: "calc(100% - 40px)",
        }}
      >
        {/* Bruno Window Header Tabs */}
        <div
          style={{
            height: 38,
            backgroundColor: "#131313",
            borderBottom: "1px solid #333",
            display: "flex",
            alignItems: "center",
            paddingLeft: 12,
            gap: 12,
            fontFamily: interFontFamily,
            fontSize: 12,
            color: "#888",
            userSelect: "none",
          }}
        >
          <div style={{ display: "flex", gap: 6 }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#ff5555" }} />
            <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#f1fa8c" }} />
            <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#50fa7b" }} />
          </div>
          <span style={{ color: "#fff", fontWeight: "bold", marginLeft: 16 }}>Bruno API Client</span>
        </div>

        {/* Content Pane: Sidebar (Collections) + Request view */}
        <div style={{ flex: 1, display: "flex", flexDirection: "row", overflow: "hidden" }}>
          
          {/* Bruno Collections Sidebar */}
          <div
            style={{
              width: 170,
              backgroundColor: "#161616",
              borderRight: "1px solid #2d2d2d",
              display: "flex",
              flexDirection: "column",
              fontFamily: interFontFamily,
              fontSize: 12,
              color: "#aaa",
              paddingTop: 12,
              userSelect: "none",
            }}
          >
            {/* Sidebar Collections Title */}
            <div style={{ paddingLeft: 12, paddingRight: 12, display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <span style={{ color: "#fff", fontWeight: "bold", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Collections
              </span>
              <div style={{ display: "flex", gap: 6, fontSize: 13, color: "#666" }}>
                <span>🔍</span>
                <span>＋</span>
              </div>
            </div>

            {/* Collection folder & Nest request items */}
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, paddingLeft: 12, color: "#fff", fontWeight: 600 }}>
                <span>📁</span>
                <span>Posts Collection</span>
              </div>

              {/* Request Items */}
              <div style={{ display: "flex", flexDirection: "column", paddingLeft: 24, gap: 4, marginTop: 4 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, backgroundColor: reqIndex === 0 ? "rgba(80, 250, 123, 0.08)" : "transparent", padding: "3px 6px", borderRadius: 4 }}>
                  <span style={{ color: "#50fa7b", fontWeight: "bold", fontSize: 9 }}>POST</span>
                  <span style={{ color: reqIndex === 0 ? "#50fa7b" : "#fff" }}>create_post</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6, backgroundColor: reqIndex === 1 ? "rgba(139, 233, 253, 0.08)" : "transparent", padding: "3px 6px", borderRadius: 4 }}>
                  <span style={{ color: "#8be9fd", fontWeight: "bold", fontSize: 9 }}>GET</span>
                  <span style={{ color: reqIndex === 1 ? "#8be9fd" : "#fff" }}>list_posts</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6, backgroundColor: reqIndex === 2 ? "rgba(255, 184, 108, 0.08)" : "transparent", padding: "3px 6px", borderRadius: 4 }}>
                  <span style={{ color: "#ffb86c", fontWeight: "bold", fontSize: 9 }}>PTCH</span>
                  <span style={{ color: reqIndex === 2 ? "#ffb86c" : "#fff" }}>update_post</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6, backgroundColor: reqIndex === 3 ? "rgba(255, 85, 85, 0.08)" : "transparent", padding: "3px 6px", borderRadius: 4 }}>
                  <span style={{ color: "#ff5555", fontWeight: "bold", fontSize: 9 }}>POST</span>
                  <span style={{ color: reqIndex === 3 ? "#ff5555" : "#fff" }}>validation_err</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bruno Request Editor & Response Panel */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
            
            {/* Request tabs */}
            <div style={{ height: 35, backgroundColor: "#141414", borderBottom: "1px solid #2d2d2d", display: "flex", alignItems: "center", paddingLeft: 12 }}>
              <div style={{ padding: "0 12px", height: "100%", display: "flex", alignItems: "center", gap: 8, backgroundColor: "#1c1c1c", borderTop: "2px solid #50fa7b", borderRight: "1px solid #2d2d2d", fontSize: 11, fontFamily: interFontFamily, color: "#fff", fontWeight: "bold" }}>
                <span style={{ color: currentReq.methodColor }}>{currentReq.method}</span>
                <span>{reqIndex === 2 ? "update_post" : reqIndex === 1 ? "list_posts" : "create_post"}</span>
                <span style={{ color: "#ff79c6", fontSize: 14 }}>•</span>
              </div>
            </div>

            {/* URL input bar (matched exactly to Bruno) */}
            <div style={{ padding: 12, borderBottom: "1px solid #2d2d2d", display: "flex", gap: 8, alignItems: "center", backgroundColor: "#181818" }}>
              <div style={{ color: currentReq.methodColor, fontWeight: "bold", fontSize: 11, fontFamily: monoFontFamily, padding: "2px 6px" }}>
                {currentReq.method}
              </div>
              <div style={{ flex: 1, backgroundColor: "#121212", border: "1px solid #2d2d2d", borderRadius: 4, padding: "5px 10px", fontFamily: monoFontFamily, fontSize: 12, color: "#fff" }}>
                {currentReq.url}
              </div>
              {/* Send Button (gold-yellow with dark text matching screenshot 10.15.42) */}
              <div
                style={{
                  backgroundColor: "#f59e0b",
                  color: "#1c1c1c",
                  fontWeight: "bold",
                  fontSize: 12,
                  padding: "6px 16px",
                  borderRadius: 4,
                  fontFamily: interFontFamily,
                  cursor: "pointer",
                  scale: `${btnScale}`,
                  boxShadow: "0 4px 10px rgba(245, 158, 11, 0.2)",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                Send
              </div>
            </div>

            {/* Content Splits: Request Body (JSON) vs Response (JSON) */}
            <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
              
              {/* Request configuration / body tab */}
              <div style={{ flex: 1, borderRight: "1px solid #2d2d2d", display: "flex", flexDirection: "column", overflow: "hidden" }}>
                <div style={{ padding: "8px 12px", fontSize: 10, color: "#888", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "0.05em", borderBottom: "1px solid #2d2d2d", fontFamily: interFontFamily, backgroundColor: "#141414", display: "flex", gap: 12 }}>
                  <span style={{ color: "#fff", borderBottom: "2px solid #f59e0b", paddingBottom: 6 }}>Body</span>
                  <span>Headers</span>
                  <span>Params</span>
                </div>
                
                {/* JSON request payload */}
                <div style={{ flex: 1, backgroundColor: "#1a1a1a", display: "flex", overflow: "hidden" }}>
                  {currentReq.body ? (
                    renderColorizedJSON(currentReq.body)
                  ) : (
                    <div style={{ color: "#666", fontStyle: "italic", fontSize: 11, padding: 12 }}>
                      No Request Body required
                    </div>
                  )}
                </div>
              </div>

              {/* Response Panel */}
              <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
                <div style={{ padding: "8px 12px", fontSize: 10, color: "#888", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "0.05em", borderBottom: "1px solid #2d2d2d", fontFamily: interFontFamily, backgroundColor: "#141414", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ color: "#fff", borderBottom: "2px solid #50fa7b", paddingBottom: 6 }}>Response</span>
                  {showResponse && (
                    <div style={{ display: "flex", gap: 8, fontSize: 10, alignItems: "center" }}>
                      <span style={{ color: currentReq.statusColor, fontWeight: "bold" }}>{currentReq.status}</span>
                      <span style={{ color: "#6272a4" }}>{currentReq.time}</span>
                      <span style={{ color: "#6272a4" }}>{currentReq.size}</span>
                    </div>
                  )}
                </div>

                {/* JSON response payload */}
                <div style={{ flex: 1, backgroundColor: "#1a1a1a", display: "flex", overflow: "hidden" }}>
                  {showResponse ? (
                    reqIndex === 2 ? (
                      // Highlight line 6 "published": true in response
                      renderColorizedJSON(currentReq.response, 6)
                    ) : (
                      renderColorizedJSON(currentReq.response)
                    )
                  ) : (
                    <div style={{ color: "#666", fontStyle: "italic", fontSize: 11, padding: 12 }}>
                      Click send to dispatch request
                    </div>
                  )}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Live Server Log Terminal (Brand Theme) */}
      <div
        style={{
          flex: 4,
          backgroundColor: "#09090b", // Brand dark card background
          border: "1px solid #27272a",
          borderRadius: 12,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.7)",
          height: "calc(100% - 40px)",
        }}
      >
        {/* Title bar */}
        <div
          style={{
            height: 38,
            backgroundColor: "#0a0a0a", // Brand surface background
            borderBottom: "1px solid #27272a",
            display: "flex",
            alignItems: "center",
            paddingLeft: 16,
            fontFamily: interFontFamily,
            fontSize: 12,
            fontWeight: "bold",
            color: "#a1a1aa", // Brand text secondary
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          Server Terminal Output
        </div>

        <div
          style={{
            flex: 1,
            padding: 16,
            fontFamily: monoFontFamily,
            fontSize: 11,
            color: "#e4e4e7", // Brand foreground
            overflowY: "auto",
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          <div style={{ color: "#22c55e", fontWeight: "bold", fontSize: 12 }}>
            Serving on http://127.0.0.1:8000 (Press Ctrl+C to stop)
          </div>
          <div style={{ color: "#71717a" }}>
            INFO:     Started server process [82049]
          </div>
          <div style={{ color: "#71717a" }}>
            INFO:     Waiting for application startup.
          </div>
          <div style={{ color: "#71717a" }}>
            INFO:     Application startup complete.
          </div>

          {/* Historical logs based on request count */}
          {frame >= 45 && (
            <div style={{ color: "#e4e4e7" }}>
              {requests[0].log}
            </div>
          )}

          {frame >= 165 + 45 && (
            <div style={{ color: "#e4e4e7" }}>
              {requests[1].log}
            </div>
          )}

          {frame >= 330 + 45 && (
            <div style={{ color: "#e4e4e7" }}>
              {requests[2].log}
            </div>
          )}

          {frame >= 495 + 45 && (
            <div style={{ color: "#ff5555", backgroundColor: "rgba(255, 85, 85, 0.15)", padding: "2px 4px", borderRadius: 4 }}>
              {requests[3].log}
            </div>
          )}
        </div>
      </div>

      {/* Floating Validation Tooltip Overlay */}
      {showValidationTooltip && (
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "40%",
            backgroundColor: "#ff5555", // Dracula Red
            color: "#ffffff",
            padding: "16px 24px",
            borderRadius: 12,
            fontFamily: interFontFamily,
            fontSize: 14,
            fontWeight: "bold",
            opacity: tooltipOpacity,
            transform: `translate(-50%, -50%) scale(${cameraScale}) translate(0px, ${tooltipTranslate}px)`,
            boxShadow: "0 20px 45px rgba(255, 85, 85, 0.4)",
            zIndex: 400,
            maxWidth: 350,
          }}
        >
          <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", opacity: 0.8, marginBottom: 4 }}>
            Blueprint Validation
          </div>
          <div>
            Invalid input schema rejected at the boundary. Your service layer never receives it.
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
