import { useEffect, useState } from "react"

const gradientStyle = {
  width: "100%",
  height: "6px",
  background: "linear-gradient(to right, #e8d5f5, #c9b8f0, #a8d8f0, #a8e8d0, #f0e8a8, #f0c8a8, #f0a8b8, #e8d5f5)",
  backgroundSize: "200% 200%",
  animation: "slideGradient 6s ease infinite",
}

export default function NmapToolPage() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const style = document.createElement("style")
    style.textContent = `
      @keyframes slideGradient {
        0%   { background-position: 0% 50%; }
        50%  { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }
      @keyframes blink {
        0%, 100% { opacity: 1; }
        50%       { opacity: 0; }
      }
      @keyframes dot-pulse {
        0%, 100% { opacity: 1; }
        50%       { opacity: 0.3; }
      }
    `
    document.head.appendChild(style)
    return () => document.head.removeChild(style)
  }, [])

  return (
    <div style={{
      margin: 0,
      background: "#111111",
      color: "#ffffff",
      fontFamily: "monospace",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      position: "relative",
    }}>

      {/* gradient banner */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        ...gradientStyle,
      }} />

      {/* main content */}
      <div style={{ padding: "2rem" }}>
        <h1 style={{
          fontSize: "48px",
          fontWeight: 700,
          letterSpacing: "-1px",
          margin: "0 0 8px",
          color: "#ffffff",
        }}>
          Under construction
          <span style={{
            display: "inline-block",
            width: "3px",
            height: "44px",
            background: "#ffffff",
            marginLeft: "6px",
            verticalAlign: "middle",
            animation: "blink 1s step-end infinite",
          }} />
        </h1>

        <p style={{
          color: "#888888",
          fontSize: "15px",
          margin: "0 0 2rem",
          lineHeight: 1.7,
        }}>
          Something is being built here.<br />
          Check back soon.
        </p>

        {/* status pill */}
        <div style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          border: "0.5px solid #333333",
          borderRadius: "999px",
          padding: "6px 16px",
          fontSize: "13px",
          color: "#aaaaaa",
        }}>
          <span style={{
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            background: "#a8e8d0",
            display: "inline-block",
            animation: "dot-pulse 2s ease infinite",
          }} />
          actively working on it
        </div>
      </div>

      {/* footer */}
      <div style={{
        position: "absolute",
        bottom: "24px",
        fontSize: "12px",
        color: "#444444",
      }}>
        © {new Date().getFullYear()} Cameron Allison
      </div>

    </div>
  )
}
