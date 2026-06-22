import React from "react";
import { Search, BookOpen, CheckCircle2, Circle, X, Home, Star, Volume2, VolumeX, Languages } from "lucide-react";
import { getUnit } from "./translations.js";

function navBtnStyle(active) {
  return {
    flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: "0.3rem",
    background: active ? "#3B6FE0" : "#23272F", color: active ? "#FFFFFF" : "#9AA4B5",
    border: "none", borderRadius: "6px", padding: "0.4rem 0.5rem", fontSize: "0.74rem",
    fontWeight: 600, cursor: "pointer", transition: "all 0.15s"
  };
}

export default function Sidebar({
  chapters, activeId, setActiveId, progress, query, setQuery, searchResults,
  mobileOpen, setMobileOpen, view, setView, muted, toggleMuted, play, t, lang, toggleLang
}) {
  const completedCount = Object.values(progress).filter(Boolean).length;
  const pct = Math.round((completedCount / chapters.length) * 100);
  let lastUnit = null;

  const goToChapter = (id) => {
    setActiveId(id);
    setView("reader");
    setMobileOpen(false);
    play("navigate");
  };

  return (
    <aside className={`sidebar ${mobileOpen ? "open" : ""}`} style={{
      width: "300px", flexShrink: 0, background: "#1C1F26", color: "#E4E8EF",
      display: "flex", flexDirection: "column", height: "100vh", position: "sticky", top: 0,
      borderRight: "1px solid #2D3340", boxShadow: "2px 0 18px rgba(0,0,0,0.18)"
    }}>
      <div style={{ padding: "1.4rem 1.3rem 1rem" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.55rem" }}>
            <div style={{
              width: "30px", height: "30px", borderRadius: "7px",
              background: "linear-gradient(135deg,#3B6FE0,#5E8CEE)",
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0
            }}>
              <BookOpen size={17} color="#FFFFFF" strokeWidth={2.4} />
            </div>
            <div>
              <div style={{ fontFamily: "'Source Serif 4', 'Noto Sans Devanagari', Georgia, serif", fontWeight: 700, fontSize: "1.05rem", color: "#FAF7F0", lineHeight: 1.1 }}>
                {t("appName")}
              </div>
              <div style={{ fontSize: "0.68rem", color: "#7D8799", letterSpacing: "0.04em", textTransform: lang === "en" ? "uppercase" : "none" }}>
                {t("studyGuide")}
              </div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}>
            <button
              onClick={() => { toggleLang(); play("click"); }}
              aria-label="Toggle language"
              style={{
                display: "flex", alignItems: "center", gap: "0.25rem", background: "#272C35", border: "none",
                color: "#C7CDD8", cursor: "pointer", padding: "4px 8px", borderRadius: "6px", fontSize: "0.7rem", fontWeight: 600
              }}
              title={t("langToggleLabel")}
            >
              <Languages size={13} /> {t("langToggleLabel")}
            </button>
            <button
              onClick={toggleMuted}
              aria-label={muted ? t("unmuteSounds") : t("muteSounds")}
              style={{ background: "none", border: "none", color: "#7D8799", cursor: "pointer", padding: "4px" }}
              title={muted ? t("soundOff") : t("soundOn")}
            >
              {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
            </button>
            <button onClick={() => setMobileOpen(false)} className="mobile-close" style={{ background: "none", border: "none", color: "#7D8799", cursor: "pointer", display: "none" }}>
              <X size={20} />
            </button>
          </div>
        </div>

        <div style={{ marginTop: "1.1rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.74rem", color: "#7D8799", marginBottom: "0.35rem" }}>
            <span>{t("yourProgress")}</span>
            <span style={{ color: "#7DA3F0", fontWeight: 600 }}>{completedCount}/{chapters.length}</span>
          </div>
          <div style={{ height: "5px", background: "#2D3340", borderRadius: "3px", overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${pct}%`, background: "linear-gradient(90deg,#3B6FE0,#7DA3F0)", borderRadius: "3px", transition: "width 0.4s ease" }} />
          </div>
        </div>

        <div style={{ position: "relative", marginTop: "1.1rem" }}>
          <Search size={15} style={{ position: "absolute", left: "0.7rem", top: "50%", transform: "translateY(-50%)", color: "#6B7587" }} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("searchPlaceholder")}
            id="global-search-input"
            style={{
              width: "100%", background: "#23272F", border: "1px solid #2D3340", borderRadius: "7px",
              padding: "0.5rem 0.7rem 0.5rem 2rem", color: "#FAF7F0", fontSize: "0.86rem", outline: "none"
            }}
          />
        </div>

        <div style={{ display: "flex", gap: "0.4rem", marginTop: "0.8rem" }}>
          <button onClick={() => { setView("home"); play("click"); }} style={navBtnStyle(view === "home")}>
            <Home size={13} /> {t("overview")}
          </button>
          <button onClick={() => { setView("bookmarks"); play("click"); }} style={navBtnStyle(view === "bookmarks")}>
            <Star size={13} /> {t("saved")}
          </button>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "0.4rem 0.8rem 1.5rem" }}>
        {query.trim() ? (
          <div>
            <div style={{ fontSize: "0.7rem", color: "#6B7587", textTransform: lang === "en" ? "uppercase" : "none", letterSpacing: "0.05em", padding: "0.6rem 0.5rem 0.3rem" }}>
              {t("results", searchResults.length)}
            </div>
            {searchResults.slice(0, 40).map((r, i) => (
              <button
                key={i}
                onClick={() => {
                  goToChapter(r.chapterId);
                  setTimeout(() => {
                    const el = document.getElementById(`block-${r.chapterId}-${r.blockIdx}`);
                    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
                  }, 80);
                }}
                style={{
                  display: "block", width: "100%", textAlign: "left", background: "none", border: "none",
                  color: "#C7CDD8", padding: "0.5rem 0.6rem", borderRadius: "6px", cursor: "pointer",
                  fontSize: "0.82rem", lineHeight: 1.4, marginBottom: "0.15rem"
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#23272F")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "none")}
              >
                <div style={{ color: "#7DA3F0", fontSize: "0.7rem", marginBottom: "0.15rem" }}>
                  {t("chShort")} {r.chapterId} · {r.chapterTitle}
                </div>
                <div>{r.snippet}</div>
              </button>
            ))}
          </div>
        ) : (
          chapters.map((ch) => {
            const unit = getUnit(lang, ch.id);
            const showUnitLabel = unit.label !== lastUnit;
            lastUnit = unit.label;
            const isActive = activeId === ch.id && view === "reader";
            const isDone = !!progress[ch.id];
            return (
              <React.Fragment key={ch.id}>
                {showUnitLabel && (
                  <div style={{ fontSize: "0.66rem", color: "#5C6577", textTransform: lang === "en" ? "uppercase" : "none", letterSpacing: "0.07em", padding: "0.85rem 0.5rem 0.25rem" }}>
                    {unit.label}
                  </div>
                )}
                <button
                  onClick={() => goToChapter(ch.id)}
                  style={{
                    display: "flex", alignItems: "center", gap: "0.55rem", width: "100%", textAlign: "left",
                    background: isActive ? "#272C35" : "none", border: "none", borderRadius: "7px",
                    padding: "0.5rem 0.6rem", cursor: "pointer", marginBottom: "0.1rem",
                    color: isActive ? "#FAF7F0" : "#B7BFCC",
                    borderLeft: isActive ? "2px solid #3B6FE0" : "2px solid transparent"
                  }}
                  onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.background = "#21252D"; }}
                  onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.background = "none"; }}
                >
                  <span style={{ flexShrink: 0, color: isDone ? "#34D9C4" : "#4A5670" }}>
                    {isDone ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                  </span>
                  <span style={{ fontSize: "0.84rem", lineHeight: 1.35, flex: 1 }}>
                    <span style={{ color: isActive ? "#7DA3F0" : "#7D8799", fontWeight: 600 }}>{ch.id}. </span>
                    {ch.title}
                  </span>
                </button>
              </React.Fragment>
            );
          })
        )}
      </div>
    </aside>
  );
}
