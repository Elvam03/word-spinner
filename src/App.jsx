import { useState, useRef, useEffect } from "react";

const WORDS = [
  { word: "Solitude", color: "#c9a84c" },
  { word: "Nostalgia", color: "#7c9fc4" },
  { word: "Rain", color: "#6ab0b0" },
  { word: "Midnight", color: "#9b87c4" },
  { word: "Longing", color: "#c47c7c" },
  { word: "Bloom", color: "#a8c47c" },
  { word: "Becoming", color: "#c4946a" },
  { word: "Silence", color: "#b0a898" },
  { word: "Storm", color: "#7c9fc4" },
  { word: "Wandering", color: "#c4b87c" },
  { word: "Unknown", color: "#9c8f7a" },
  { word: "Yearning", color: "#c47c9b" },
  { word: "Echo", color: "#8fa6c9" },
  { word: "Between", color: "#d1a76a" },
  { word: "Fading", color: "#9aa3a8" },
  { word: "Horizon", color: "#7ca6c4" },
  { word: "Stillness", color: "#b8b2a6" },
  { word: "Collapse", color: "#8c6a6a" },
  { word: "Rise", color: "#a8c47c" },
  { word: "Depth", color: "#6a8c9c" },
  { word: "Unseen", color: "#9a9a9a" },
  { word: "Lingering", color: "#b89c7c" },
  { word: "Vanish", color: "#a8a8a8" },
  { word: "Distant", color: "#7c9fc4" },
  { word: "Infinite", color: "#7c8fc4" },
  { word: "Blur", color: "#a0a0a0" },
  { word: "Hollow", color: "#8c7c7c" },
  { word: "Pulse", color: "#c46a6a" },
  { word: "Surrender", color: "#c4a67c" },
  { word: "Whisper", color: "#b0a8c4" },


];

const NUM = WORDS.length;
const SLICE = (2 * Math.PI) / NUM;

function drawWheel(canvas, rotation) {
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const cx = W / 2;
  const cy = W / 2;
  const R = W / 2 - 8;

  ctx.clearRect(0, 0, W, W);

  // Outer ring glow
  const outerGlow = ctx.createRadialGradient(cx, cy, R - 10, cx, cy, R + 5);
  outerGlow.addColorStop(0, "rgba(201,168,76,0.15)");
  outerGlow.addColorStop(1, "rgba(201,168,76,0)");
  ctx.beginPath();
  ctx.arc(cx, cy, R + 5, 0, 2 * Math.PI);
  ctx.fillStyle = outerGlow;
  ctx.fill();

  // Slices
  for (let i = 0; i < NUM; i++) {
    const start = rotation + i * SLICE;
    const end = start + SLICE;
    const mid = start + SLICE / 2;

    // Slice background
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, R, start, end);
    ctx.closePath();

    const even = i % 2 === 0;
    ctx.fillStyle = even ? "#1a1612" : "#13110e";
    ctx.fill();

    // Subtle colored accent near rim
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(start) * (R * 0.68), cy + Math.sin(start) * (R * 0.68));
    ctx.arc(cx, cy, R, start, end);
    ctx.lineTo(cx + Math.cos(end) * (R * 0.68), cy + Math.sin(end) * (R * 0.68));
    ctx.arc(cx, cy, R * 0.68, end, start, true);
    ctx.closePath();
    ctx.fillStyle = WORDS[i].color + "18";
    ctx.fill();

    // Slice border
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, R, start, end);
    ctx.closePath();
    ctx.strokeStyle = "rgba(201,168,76,0.25)";
    ctx.lineWidth = 1;
    ctx.stroke();

    // Word text
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(mid);
    ctx.textAlign = "right";
    ctx.font = `bold ${Math.max(11, Math.floor(W * 0.038))}px 'Playfair Display', Georgia, serif`;
    ctx.fillStyle = WORDS[i].color;
    ctx.shadowColor = WORDS[i].color;
    ctx.shadowBlur = 6;
    ctx.fillText(WORDS[i].word, R - 16, 5);
    ctx.restore();
  }

  // Center cap
  const capGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 32);
  capGrad.addColorStop(0, "#2e2518");
  capGrad.addColorStop(1, "#1a1410");
  ctx.beginPath();
  ctx.arc(cx, cy, 30, 0, 2 * Math.PI);
  ctx.fillStyle = capGrad;
  ctx.fill();
  ctx.strokeStyle = "rgba(201,168,76,0.6)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Center ornament
  ctx.font = `${Math.floor(W * 0.045)}px Georgia`;
  ctx.fillStyle = "rgba(201,168,76,0.7)";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("✦", cx, cy);

  // Outer border
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, 2 * Math.PI);
  ctx.strokeStyle = "rgba(201,168,76,0.4)";
  ctx.lineWidth = 2;
  ctx.stroke();
}


function App() {

  const canvasRef = useRef(null);
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [result, setResult] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const animRef = useRef(null);
  const rotRef = useRef(0);

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=EB+Garamond:ital,wght@0,400;1,400&display=swap";
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) drawWheel(canvas, rotRef.current);
  }, []);

  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    setResult(null);
    setRevealed(false);

    const extraSpins = 6 + Math.random() * 6;
    const landAngle = Math.random() * 2 * Math.PI;
    const totalRotation = extraSpins * 2 * Math.PI + landAngle;
    const duration = 4000 + Math.random() * 1500;
    const startTime = performance.now();
    const startRot = rotRef.current;

    const easeOut = (t) => 1 - Math.pow(1 - t, 4);

    const animate = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      const eased = easeOut(t);
      const currentRot = startRot + totalRotation * eased;
      rotRef.current = currentRot;

      const canvas = canvasRef.current;
      if (canvas) drawWheel(canvas, currentRot);

      if (t < 1) {
        animRef.current = requestAnimationFrame(animate);
      } else {
        // Figure out which segment is under the pointer (right side, angle = 0)
        const normalised = (((-currentRot) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
        const index = Math.floor(normalised / SLICE) % NUM;
        setResult(WORDS[index]);
        setSpinning(false);
        setTimeout(() => setRevealed(true), 200);
      }
    };

    animRef.current = requestAnimationFrame(animate);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "radial-gradient(ellipse at 50% 0%, #1e1810 0%, #0d0b08 60%, #080705 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'EB Garamond', Georgia, serif",
        padding: "2rem 1rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background texture dots */}
      <div style={{
        position: "absolute", inset: 0, opacity: 0.04,
        backgroundImage: "radial-gradient(circle, #c9a84c 1px, transparent 1px)",
        backgroundSize: "28px 28px",
        pointerEvents: "none",
      }} />

      {/* Corner ornaments */}
      {["0 0", "100% 0", "0 100%", "100% 100%"].map((pos, i) => (
        <div key={i} style={{
          position: "absolute",
          top: pos.split(" ")[1] === "0" ? "16px" : "auto",
          bottom: pos.split(" ")[1] === "100%" ? "16px" : "auto",
          left: pos.split(" ")[0] === "0" ? "16px" : "auto",
          right: pos.split(" ")[0] === "100%" ? "16px" : "auto",
          color: "rgba(201,168,76,0.2)",
          fontSize: "1.5rem",
          lineHeight: 1,
        }}>❧</div>
      ))}

      {/* Title */}
      <div style={{ textAlign: "center", marginBottom: "2rem" }}>
        <div style={{
          color: "rgba(201,168,76,0.5)",
          fontSize: "0.7rem",
          letterSpacing: "0.35em",
          textTransform: "uppercase",
          marginBottom: "0.5rem",
          fontFamily: "'EB Garamond', serif",
        }}>
          ✦ &nbsp; A Poet's Fortune &nbsp; ✦
        </div>
        <h1 style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: "clamp(1.8rem, 5vw, 3rem)",
          fontWeight: 700,
          color: "#e8d5a0",
          margin: 0,
          letterSpacing: "-0.01em",
          lineHeight: 1.1,
        }}>
          Spin the Word
        </h1>
        <p style={{
          color: "rgba(201,168,76,0.45)",
          fontSize: "0.95rem",
          marginTop: "0.5rem",
          fontStyle: "italic",
          letterSpacing: "0.05em",
        }}>
          Let the wheel choose your muse
        </p>
      </div>

      {/* Wheel + pointer */}
      <div style={{ position: "relative", display: "inline-block" }}>
        {/* Pointer */}
        <div style={{
          position: "absolute",
          right: "-18px",
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 10,
          filter: "drop-shadow(0 0 6px rgba(201,168,76,0.6))",
        }}>
          <svg width="28" height="28" viewBox="0 0 28 28">
            <polygon points="28,14 6,4 10,14 6,24" fill="#c9a84c" />
            <polygon points="28,14 6,4 10,14 6,24" fill="none" stroke="#e8d5a0" strokeWidth="0.5" />
          </svg>
        </div>

        <canvas
          ref={canvasRef}
          width={380}
          height={380}
          style={{
            display: "block",
            borderRadius: "50%",
            boxShadow: "0 0 60px rgba(201,168,76,0.08), 0 0 120px rgba(0,0,0,0.8), inset 0 0 0 1px rgba(201,168,76,0.1)",
            cursor: spinning ? "not-allowed" : "pointer",
          }}
          onClick={spin}
        />
      </div>

      {/* Spin button */}
      <button
        onClick={spin}
        disabled={spinning}
        style={{
          marginTop: "2rem",
          padding: "0.75rem 2.5rem",
          background: spinning ? "transparent" : "linear-gradient(135deg, #2a2010 0%, #1a1408 100%)",
          border: `1px solid ${spinning ? "rgba(201,168,76,0.2)" : "rgba(201,168,76,0.55)"}`,
          color: spinning ? "rgba(201,168,76,0.35)" : "#c9a84c",
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: "1rem",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          cursor: spinning ? "not-allowed" : "pointer",
          borderRadius: "2px",
          transition: "all 0.3s ease",
          boxShadow: spinning ? "none" : "0 0 20px rgba(201,168,76,0.08)",
        }}
        onMouseEnter={e => {
          if (!spinning) {
            e.currentTarget.style.background = "linear-gradient(135deg, #3a2e16 0%, #261d0c 100%)";
            e.currentTarget.style.boxShadow = "0 0 30px rgba(201,168,76,0.15)";
          }
        }}
        onMouseLeave={e => {
          if (!spinning) {
            e.currentTarget.style.background = "linear-gradient(135deg, #2a2010 0%, #1a1408 100%)";
            e.currentTarget.style.boxShadow = "0 0 20px rgba(201,168,76,0.08)";
          }
        }}
      >
        {spinning ? "Spinning..." : "Spin the Wheel"}
      </button>

      {/* Result reveal */}
      <div style={{
        marginTop: "2rem",
        minHeight: "120px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        transition: "all 0.6s ease",
      }}>
        {result && (
          <div style={{
            opacity: revealed ? 1 : 0,
            transform: revealed ? "translateY(0)" : "translateY(12px)",
            transition: "opacity 0.8s ease, transform 0.8s ease",
          }}>
            <div style={{
              color: "rgba(201,168,76,0.5)",
              fontSize: "0.65rem",
              letterSpacing: "0.4em",
              textTransform: "uppercase",
              marginBottom: "0.75rem",
            }}>
              Your word is
            </div>
            <div style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "clamp(2.2rem, 7vw, 3.8rem)",
              fontWeight: 700,
              fontStyle: "italic",
              color: result.color,
              textShadow: `0 0 40px ${result.color}60, 0 0 80px ${result.color}20`,
              letterSpacing: "-0.02em",
              lineHeight: 1,
              marginBottom: "0.75rem",
            }}>
              {result.word}
            </div>
            <div style={{
              color: "rgba(201,168,76,0.35)",
              fontSize: "0.85rem",
              fontStyle: "italic",
              letterSpacing: "0.05em",
            }}>
              Let your pen find what this word holds.
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App
