import React, { useEffect, useRef, useState } from "react";
import { CheckCircle2, Circle, ChevronRight, Clock } from "lucide-react";
import Block from "./Block.jsx";
import { BackRow } from "./HomeView.jsx";
import { getUnit } from "./translations.js";

function navArrowStyle(dir) {
  return {
    display: "flex", alignItems: "center", gap: "0.5rem", background: "#FFFFFF",
    border: "1px solid #E2E6EC", borderRadius: "9px", padding: "0.7rem 1rem", cursor: "pointer",
    color: "#1C1F26", fontSize: "0.86rem", fontWeight: 600, maxWidth: "300px",
    marginLeft: dir === "right" ? "auto" : 0
  };
}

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

function CelebrationOverlay({ t }) {
  const pieces = Array.from({ length: 28 });
  const colors = ["#3B6FE0", "#7DA3F0", "#34D9C4", "#FFD166", "#FAF7F0"];
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 60, overflow: "hidden" }}>
      {pieces.map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${Math.random() * 100}%`,
            top: "-10px",
            width: "8px",
            height: "8px",
            background: colors[i % colors.length],
            borderRadius: i % 2 === 0 ? "50%" : "2px",
            animation: `confettiFall ${1.4 + Math.random() * 1}s ease-in forwards`,
            animationDelay: `${Math.random() * 0.4}s`
          }}
        />
      ))}
      <div style={{
        position: "absolute", top: "30%", left: "50%", transform: "translate(-50%, -50%)",
        background: "#1C1F26", color: "#FAF7F0", padding: "1rem 1.6rem", borderRadius: "14px",
        fontFamily: "'Source Serif 4', 'Noto Sans Devanagari', Georgia, serif", fontSize: "1.2rem", fontWeight: 700,
        animation: "popIn 0.5s cubic-bezier(0.34,1.56,0.64,1)", boxShadow: "0 12px 40px rgba(0,0,0,0.3)",
        textAlign: "center"
      }}>
        {t("allDoneTitle")}
        <div style={{ fontSize: "0.8rem", fontWeight: 400, color: "#9AA4B5", marginTop: "0.3rem" }}>
          {t("allDoneDesc")}
        </div>
      </div>
    </div>
  );
}

export default function ReaderView({
  chapter, chapters, progress, toggleComplete, bookmarks, toggleBookmark,
  query, setActiveId, setView, play, allDoneCelebrated, markAllDoneCelebrated, t, lang
}) {
  const idx = chapters.findIndex((c) => c.id === chapter.id);
  const prev = idx > 0 ? chapters[idx - 1] : null;
  const next = idx < chapters.length - 1 ? chapters[idx + 1] : null;
  const isDone = !!progress[chapter.id];
  const readerRef = useRef(null);
  const [scrollPct, setScrollPct] = useState(0);
  const [celebrate, setCelebrate] = useState(false);
  const mins = estimateReadMinutes(chapter);
  const unit = getUnit(lang, chapter.id);

  useEffect(() => {
    if (readerRef.current) readerRef.current.scrollTo({ top: 0 });
    setScrollPct(0);
  }, [chapter.id]);

  useEffect(() => {
    const el = readerRef.current;
    if (!el) return;
    const onScroll = () => {
      const max = el.scrollHeight - el.clientHeight;
      setScrollPct(max > 0 ? Math.min(100, Math.round((el.scrollTop / max) * 100)) : 0);
    };
    el.addEventListener("scroll", onScroll);
    return () => el.removeEventListener("scroll", onScroll);
  }, [chapter.id]);

  const handleComplete = () => {
    const willBeDone = !isDone;
    toggleComplete(chapter.id);
    if (willBeDone) {
      play("complete");
      const allDoneAfter = chapters.every((c) => (c.id === chapter.id ? true : progress[c.id]));
      if (allDoneAfter && !allDoneCelebrated) {
        setTimeout(() => play("allDone"), 350);
        markAllDoneCelebrated();
        setCelebrate(true);
        setTimeout(() => setCelebrate(false), 2200);
      }
    } else {
      play("uncomplete");
    }
  };

  const blocks = chapter.blocks;
  const rendered = [];
  let i = 0;
  while (i < blocks.length) {
    if (blocks[i].type === "bullet") {
      const group = [];
      while (i < blocks.length && blocks[i].type === "bullet") {
        group.push({ block: blocks[i], idx: i });
        i++;
      }
      rendered.push(
        <ul key={`ul-${group[0].idx}`} style={{ margin: "0 0 0.9rem", padding: 0 }}>
          {group.map((g) => (
            <Block key={g.idx} block={g.block} idx={g.idx} chapterId={chapter.id} query={query} bookmarks={bookmarks} toggleBookmark={toggleBookmark} play={play} t={t} />
          ))}
        </ul>
      );
    } else {
      rendered.push(
        <Block key={i} block={blocks[i]} idx={i} chapterId={chapter.id} query={query} bookmarks={bookmarks} toggleBookmark={toggleBookmark} play={play} t={t} />
      );
      i++;
    }
  }

  return (
    <div style={{ position: "relative" }}>
      <div style={{ position: "sticky", top: 0, height: "3px", background: "#E2E6EC", zIndex: 20 }}>
        <div style={{ height: "100%", width: `${scrollPct}%`, background: "linear-gradient(90deg,#3B6FE0,#7DA3F0)", transition: "width 0.15s ease" }} />
      </div>

      {celebrate && <CelebrationOverlay t={t} />}

      <div ref={readerRef} style={{ maxWidth: "760px", margin: "0 auto", padding: "2rem 2rem 6rem", maxHeight: "calc(100vh - 3px)", overflowY: "auto" }}>
        <BackRow
          onClick={() => { setView("home"); play("click"); }}
          label={t("backToOverview")}
        />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.5rem" }}>
          <div style={{ fontSize: "0.74rem", color: "#6B7587", fontWeight: 700, textTransform: lang === "en" ? "uppercase" : "none", letterSpacing: "0.06em" }}>
            {unit.label} · {t("chapterOf", chapter.id, chapters.length)}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.3rem", fontSize: "0.76rem", color: "#9AA4B5" }}>
            <Clock size={12} /> {t("minRead", mins)}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "1rem", marginBottom: "1.6rem" }}>
          <h1 style={{ fontFamily: "'Source Serif 4', 'Noto Sans Devanagari', Georgia, serif", fontSize: "2rem", fontWeight: 700, color: "#1C1F26", lineHeight: 1.2 }}>
            {chapter.title}
          </h1>
          <button
            onClick={handleComplete}
            style={{
              display: "flex", alignItems: "center", gap: "0.4rem", flexShrink: 0,
              background: isDone ? "#DEFAF6" : "#EAF0FD", color: isDone ? "#0D8276" : "#2F5BC4",
              border: `1px solid ${isDone ? "#9FE5DB" : "#BBD0F7"}`, borderRadius: "20px",
              padding: "0.4rem 0.85rem", fontSize: "0.8rem", fontWeight: 600, cursor: "pointer",
              marginTop: "0.4rem", transition: "transform 0.15s"
            }}
            onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.96)")}
            onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            {isDone ? <CheckCircle2 size={15} /> : <Circle size={15} />}
            {isDone ? t("completed") : t("markComplete")}
          </button>
        </div>

        <div className="reader-content">{rendered}</div>

        <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", marginTop: "3rem", paddingTop: "1.8rem", borderTop: "1px solid #E2E6EC" }}>
          {prev ? (
            <button onClick={() => { setActiveId(prev.id); play("navigate"); }} style={navArrowStyle("left")}>
              <ChevronRight size={16} style={{ transform: "rotate(180deg)" }} />
              <div style={{ textAlign: "left" }}>
                <div style={{ fontSize: "0.68rem", opacity: 0.7 }}>{t("previous")}</div>
                <div>{t("chShort")} {prev.id}: {prev.title}</div>
              </div>
            </button>
          ) : <div />}
          {next ? (
            <button onClick={() => { setActiveId(next.id); play("navigate"); }} style={navArrowStyle("right")}>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: "0.68rem", opacity: 0.7 }}>{t("next")}</div>
                <div>{t("chShort")} {next.id}: {next.title}</div>
              </div>
              <ChevronRight size={16} />
            </button>
          ) : <div />}
        </div>
      </div>
    </div>
  );
}
