import React, { useEffect, useState } from "react";
import { BookOpen } from "lucide-react";

export default function SplashScreen({ onDone, play, t }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 120);
    const t2 = setTimeout(() => play("splashChime"), 200);
    const t3 = setTimeout(() => setPhase(2), 1000);
    const t4 = setTimeout(() => setPhase(3), 1900);
    const t5 = setTimeout(() => onDone(), 2500);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); clearTimeout(t5); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div style={{
      position: "fixed", inset: 0,
      background: "radial-gradient(circle at 50% 35%, #272C35 0%, #1C1F26 65%)",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      zIndex: 100, opacity: phase === 3 ? 0 : 1, transition: "opacity 0.6s ease",
      pointerEvents: phase === 3 ? "none" : "auto"
    }}>
      <div style={{
        width: "64px", height: "64px", borderRadius: "16px",
        background: "linear-gradient(135deg,#3B6FE0,#7DA3F0)",
        display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.6rem",
        opacity: phase >= 1 ? 1 : 0, transform: phase >= 1 ? "scale(1)" : "scale(0.7)",
        transition: "all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)",
        boxShadow: phase >= 1 ? "0 0 50px rgba(59,111,224,0.45)" : "none"
      }}>
        <BookOpen size={34} color="#FFFFFF" strokeWidth={2.2} />
      </div>

      <div style={{ overflow: "hidden" }}>
        <h1 style={{
          fontFamily: "'Source Serif 4', 'Noto Sans Devanagari', Georgia, serif", fontSize: "2.4rem", fontWeight: 700,
          color: "#FAF7F0", letterSpacing: "0.01em", margin: 0, textAlign: "center",
          opacity: phase >= 1 ? 1 : 0, transform: phase >= 1 ? "translateY(0)" : "translateY(24px)",
          transition: "all 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.1s"
        }}>
          {t("splashTitle")}
        </h1>
      </div>
      <div style={{
        fontSize: "0.95rem", color: "#7DA3F0", fontWeight: 600, letterSpacing: "0.12em",
        textTransform: "uppercase", marginTop: "0.5rem",
        opacity: phase >= 1 ? 1 : 0, transform: phase >= 1 ? "translateY(0)" : "translateY(16px)",
        transition: "all 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.25s"
      }}>
        {t("splashSubtitle")}
      </div>

      <div style={{
        marginTop: "2.6rem", display: "flex", alignItems: "center", gap: "0.6rem",
        opacity: phase >= 2 ? 1 : 0, transition: "opacity 0.7s ease 0.1s"
      }}>
        <div style={{ width: "26px", height: "1px", background: "#2D3340" }} />
        <span style={{ fontSize: "0.76rem", color: "#7D8799", letterSpacing: "0.04em" }}>
          {t("madeBy")} <span style={{ color: "#D8DEE8", fontWeight: 600 }}>Ujwal Dhakal</span>
        </span>
        <div style={{ width: "26px", height: "1px", background: "#2D3340" }} />
      </div>
    </div>
  );
}
