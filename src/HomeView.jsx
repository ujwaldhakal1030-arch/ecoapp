import React, { useState, useMemo } from "react";
import { CheckCircle2, Circle, ChevronRight, Clock } from "lucide-react";
import { getUnit, TRANSLATIONS } from "./translations.js";

function estimateReadMinutes(chapter) {
  const words = chapter.blocks.reduce((sum, b) => {
    if (b.text) return sum + b.text.split(/\s+/).length;
    if (b.type === "table") {
      const flat = [...(b.header || []), ...(b.rows || []).flat()].join(" ");
      return sum + flat.split(/\s+/).length;
    }
    return sum;
  }, 0);
  return Math.max(2, Math.round(words / 180));
}

export function BackRow({ onClick, label }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: "flex", alignItems: "center", gap: "0.35rem", background: "none", border: "none",
        color: "#5C6577", fontSize: "0.82rem", fontWeight: 600, cursor: "pointer", padding: "0.3rem 0",
        marginBottom: "1.4rem"
      }}
      onMouseEnter={(e) => (e.currentTarget.style.color = "#3B6FE0")}
      onMouseLeave={(e) => (e.currentTarget.style.color = "#5C6577")}
    >
      <ChevronRight size={15} style={{ transform: "rotate(180deg)" }} />
      {label}
    </button>
  );
}

function StatCard({ label, value, accent, onClick }) {
  return (
    <button
      onClick={onClick}
      disabled={!onClick}
      style={{
        background: accent ? "#1C1F26" : "#FFFFFF", border: "1px solid #E2E6EC", borderRadius: "10px",
        padding: "1rem 1.3rem", minWidth: "120px", textAlign: "left", cursor: onClick ? "pointer" : "default",
        transition: "all 0.18s ease", boxShadow: "0 1px 2px rgba(28,31,38,0.04)"
      }}
      onMouseEnter={(e) => {
        if (onClick) {
          e.currentTarget.style.borderColor = "#3B6FE0";
          e.currentTarget.style.transform = "translateY(-2px)";
          e.currentTarget.style.boxShadow = "0 6px 16px rgba(59,111,224,0.16)";
        }
      }}
      onMouseLeave={(e) => {
        if (onClick) {
          e.currentTarget.style.borderColor = "#E2E6EC";
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 1px 2px rgba(28,31,38,0.04)";
        }
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ fontFamily: "'Source Serif 4', 'Noto Sans Devanagari', Georgia, serif", fontSize: "2rem", fontWeight: 700, color: accent ? "#7DA3F0" : "#1C1F26" }}>
          {value}
        </div>
        {onClick && <ChevronRight size={15} color={accent ? "#7D8799" : "#D6DCE5"} />}
      </div>
      <div style={{ fontSize: "0.76rem", color: accent ? "#9AA4B5" : "#6B7587", marginTop: "0.1rem" }}>{label}</div>
    </button>
  );
}

export default function HomeView({ chapters, progress, setActiveId, setView, play, t, lang }) {
  const [mode, setMode] = useState("home");
  const [expandedUnit, setExpandedUnit] = useState(null);
  const completedCount = Object.values(progress).filter(Boolean).length;
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const unitNums = Object.keys(dict.units).map(Number);

  const chaptersByUnitNum = useMemo(() => {
    const map = {};
    chapters.forEach((ch) => {
      const u = getUnit(lang, ch.id).label;
      if (!map[u]) map[u] = [];
      map[u].push(ch);
    });
    return map;
  }, [chapters, lang]);

  const goTo = (id) => {
    setActiveId(id);
    setView("reader");
    play("navigate");
  };

  if (mode === "allChapters") {
    return (
      <div style={{ maxWidth: "860px", margin: "0 auto", padding: "2.6rem 2rem 5rem" }}>
        <BackRow onClick={() => { setMode("home"); play("click"); }} label={t("backToOverview")} />
        <h1 style={{ fontFamily: "'Source Serif 4', 'Noto Sans Devanagari', Georgia, serif", fontSize: "2.1rem", fontWeight: 700, color: "#1C1F26", marginBottom: "0.3rem" }}>
          {t("allChapters")}
        </h1>
        <p style={{ color: "#5A6478", marginBottom: "2rem" }}>{t("allChaptersDesc")}</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "0.85rem" }}>
          {chapters.map((ch) => {
            const isDone = !!progress[ch.id];
            const mins = estimateReadMinutes(ch);
            const unit = getUnit(lang, ch.id);
            return (
              <button
                key={ch.id}
                onClick={() => goTo(ch.id)}
                style={{
                  textAlign: "left", background: "#FFFFFF", border: "1px solid #E2E6EC", borderRadius: "12px",
                  padding: "1.1rem 1.15rem", cursor: "pointer", transition: "all 0.18s ease",
                  boxShadow: "0 1px 2px rgba(28,31,38,0.04)", display: "flex", flexDirection: "column", gap: "0.6rem"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#3B6FE0";
                  e.currentTarget.style.boxShadow = "0 6px 18px rgba(59,111,224,0.15)";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "#E2E6EC";
                  e.currentTarget.style.boxShadow = "0 1px 2px rgba(28,31,38,0.04)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{
                    fontFamily: "'Source Serif 4', 'Noto Sans Devanagari', Georgia, serif", fontSize: "1.5rem", fontWeight: 700,
                    color: isDone ? "#0D8276" : "#3B6FE0"
                  }}>
                    {String(ch.id).padStart(2, "0")}
                  </span>
                  {isDone ? <CheckCircle2 size={18} color="#0D8276" /> : <Circle size={18} color="#D6DCE5" />}
                </div>
                <div style={{ fontSize: "0.94rem", color: "#1C1F26", fontWeight: 600, lineHeight: 1.35 }}>{ch.title}</div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: "0.68rem", color: "#6B7587", fontWeight: 700, textTransform: lang === "en" ? "uppercase" : "none", letterSpacing: "0.04em" }}>
                    {unit.label}
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: "0.25rem", fontSize: "0.7rem", color: "#9AA4B5" }}>
                    <Clock size={11} /> {t("min", mins)}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (mode === "units") {
    return (
      <div style={{ maxWidth: "780px", margin: "0 auto", padding: "2.6rem 2rem 5rem" }}>
        <BackRow onClick={() => { setMode("home"); play("click"); }} label={t("backToOverview")} />
        <h1 style={{ fontFamily: "'Source Serif 4', 'Noto Sans Devanagari', Georgia, serif", fontSize: "2.1rem", fontWeight: 700, color: "#1C1F26", marginBottom: "0.3rem" }}>
          {t("browseByUnit")}
        </h1>
        <p style={{ color: "#5A6478", marginBottom: "2rem" }}>{t("browseByUnitDesc")}</p>
        <div style={{ display: "grid", gap: "0.7rem" }}>
          {unitNums.map((num, i) => {
            const unitInfo = dict.units[num];
            const list = chaptersByUnitNum[unitInfo.label] || [];
            const isOpen = expandedUnit === unitInfo.label;
            const doneInUnit = list.filter((ch) => progress[ch.id]).length;
            return (
              <div key={num} style={{
                background: "#FFFFFF", border: `1px solid ${isOpen ? "#3B6FE0" : "#E2E6EC"}`, borderRadius: "12px",
                overflow: "hidden", transition: "border-color 0.2s ease"
              }}>
                <button
                  onClick={() => { setExpandedUnit(isOpen ? null : unitInfo.label); play("click"); }}
                  style={{
                    width: "100%", display: "flex", alignItems: "center", gap: "1rem", textAlign: "left",
                    background: "none", border: "none", cursor: "pointer", padding: "1.1rem 1.3rem"
                  }}
                >
                  <div style={{
                    width: "38px", height: "38px", borderRadius: "9px", flexShrink: 0,
                    background: isOpen ? "#1C1F26" : "#EAF0FD", color: isOpen ? "#7DA3F0" : "#3B6FE0",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontFamily: "'Source Serif 4', 'Noto Sans Devanagari', serif", fontWeight: 700, fontSize: "1.05rem", transition: "all 0.2s"
                  }}>
                    {i + 1}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: "0.68rem", color: "#6B7587", fontWeight: 700, textTransform: lang === "en" ? "uppercase" : "none", letterSpacing: "0.05em" }}>{unitInfo.label}</div>
                    <div style={{ fontSize: "1.08rem", fontWeight: 700, color: "#1C1F26", fontFamily: "'Source Serif 4', 'Noto Sans Devanagari', Georgia, serif" }}>
                      {unitInfo.title}
                    </div>
                  </div>
                  <div style={{ fontSize: "0.78rem", color: "#8B93A0", marginRight: "0.3rem" }}>
                    {doneInUnit}/{list.length}
                  </div>
                  <ChevronRight size={18} color="#D6DCE5" style={{ transform: isOpen ? "rotate(90deg)" : "rotate(0)", transition: "transform 0.2s" }} />
                </button>
                {isOpen && (
                  <div style={{ borderTop: "1px solid #EBEFF5", padding: "0.5rem 0.8rem 0.8rem" }}>
                    {list.map((ch) => {
                      const isDone = !!progress[ch.id];
                      return (
                        <button
                          key={ch.id}
                          onClick={() => goTo(ch.id)}
                          style={{
                            display: "flex", alignItems: "center", gap: "0.7rem", width: "100%", textAlign: "left",
                            background: "none", border: "none", borderRadius: "8px", padding: "0.55rem 0.6rem",
                            cursor: "pointer", color: "#2B3344"
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.background = "#F2F5FA")}
                          onMouseLeave={(e) => (e.currentTarget.style.background = "none")}
                        >
                          <span style={{ color: isDone ? "#0D8276" : "#D6DCE5", flexShrink: 0 }}>
                            {isDone ? <CheckCircle2 size={15} /> : <Circle size={15} />}
                          </span>
                          <span style={{ fontSize: "0.88rem", flex: 1 }}>
                            <span style={{ color: "#6B7587", fontWeight: 700 }}>{t("chShort")} {ch.id}. </span>
                            {ch.title}
                          </span>
                          <ChevronRight size={14} color="#D6DCE5" />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "780px", margin: "0 auto", padding: "3rem 2rem 5rem" }}>
      <div style={{ fontSize: "0.78rem", color: "#3B6FE0", fontWeight: 700, letterSpacing: "0.08em", textTransform: lang === "en" ? "uppercase" : "none", marginBottom: "0.6rem" }}>
        {t("nepalCurriculum")}
      </div>
      <h1 style={{
        fontFamily: "'Source Serif 4', 'Noto Sans Devanagari', Georgia, serif", fontSize: "2.6rem", fontWeight: 700, lineHeight: 1.1, marginBottom: "1rem",
        background: "linear-gradient(100deg, #1C1F26 35%, #2F5BC4 75%, #3B6FE0 100%)",
        WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text"
      }}>
        {t("heroTitle")}
      </h1>
      <p style={{ fontSize: "1.08rem", color: "#5A6478", lineHeight: 1.7, marginBottom: "2.2rem", maxWidth: "620px" }}>
        {t("heroDesc")}
      </p>

      <div style={{ display: "flex", gap: "1rem", marginBottom: "3rem", flexWrap: "wrap" }}>
        <StatCard label={t("statChapters")} value={chapters.length} onClick={() => { setMode("allChapters"); play("click"); }} />
        <StatCard label={t("statCompleted")} value={completedCount} accent />
        <StatCard label={t("statUnits")} value={unitNums.length} onClick={() => { setMode("units"); play("click"); }} />
      </div>

      <h2 style={{ fontFamily: "'Source Serif 4', 'Noto Sans Devanagari', Georgia, serif", fontSize: "1.3rem", fontWeight: 700, color: "#1C1F26", marginBottom: "1rem" }}>
        {t("continueWhereLeftOff")}
      </h2>
      <div style={{ display: "grid", gap: "0.6rem" }}>
        {chapters.map((ch) => {
          const isDone = !!progress[ch.id];
          const unit = getUnit(lang, ch.id);
          return (
            <button
              key={ch.id}
              onClick={() => goTo(ch.id)}
              style={{
                display: "flex", alignItems: "center", gap: "0.9rem", textAlign: "left",
                background: "#FFFFFF", border: "1px solid #E2E6EC", borderRadius: "9px",
                padding: "0.85rem 1.1rem", cursor: "pointer", transition: "all 0.18s ease",
                boxShadow: "0 1px 2px rgba(28,31,38,0.04)"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#3B6FE0";
                e.currentTarget.style.transform = "translateX(2px)";
                e.currentTarget.style.boxShadow = "0 4px 14px rgba(59,111,224,0.13)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "#E2E6EC";
                e.currentTarget.style.transform = "translateX(0)";
                e.currentTarget.style.boxShadow = "0 1px 2px rgba(28,31,38,0.04)";
              }}
            >
              <span style={{ color: isDone ? "#0D8276" : "#D6DCE5", flexShrink: 0 }}>
                {isDone ? <CheckCircle2 size={20} /> : <Circle size={20} />}
              </span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: "0.68rem", color: "#6B7587", fontWeight: 700, textTransform: lang === "en" ? "uppercase" : "none", letterSpacing: "0.05em" }}>
                  {unit.label} · {t("chapterWord")} {ch.id}
                </div>
                <div style={{ fontSize: "1rem", color: "#1C1F26", fontWeight: 600, marginTop: "0.1rem" }}>{ch.title}</div>
              </div>
              <ChevronRight size={18} color="#D6DCE5" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
