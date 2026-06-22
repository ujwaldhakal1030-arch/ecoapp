import React, { useState, useEffect, useMemo, useCallback } from "react";
import { Menu } from "lucide-react";
import { CHAPTERS_DATA } from "./chaptersData.js";
import { usePersistentState, useSound, useLanguage } from "./hooks.js";
import { t as translate } from "./translations.js";
import Sidebar from "./Sidebar.jsx";
import HomeView from "./HomeView.jsx";
import BookmarksView from "./BookmarksView.jsx";
import ReaderView from "./ReaderView.jsx";
import SplashScreen from "./SplashScreen.jsx";

function buildSearchIndex(chapters) {
  const index = [];
  chapters.forEach((ch) => {
    ch.blocks.forEach((b, blockIdx) => {
      if (b.text) {
        index.push({ chapterId: ch.id, chapterTitle: ch.title, blockIdx, text: b.text });
      } else if (b.type === "table") {
        const flat = [...(b.header || []), ...(b.rows || []).flat()].join(" ");
        index.push({ chapterId: ch.id, chapterTitle: ch.title, blockIdx, text: flat });
      }
    });
  });
  return index;
}

export default function App() {
  const chapters = CHAPTERS_DATA;
  const [activeId, setActiveId] = useState(1);
  const [view, setView] = useState("home");
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const [allDoneCelebrated, setAllDoneCelebrated] = usePersistentState("eco-alldone-celebrated", false);

  const [progress, setProgress] = usePersistentState("eco-progress", {});
  const [bookmarks, setBookmarks] = usePersistentState("eco-bookmarks", {});
  const { play, muted, toggleMuted } = useSound();
  const { lang, toggleLang } = useLanguage();

  const t = useCallback((key, ...args) => translate(lang, key, ...args), [lang]);

  const handleSplashDone = useCallback(() => setShowSplash(false), []);

  const toggleComplete = useCallback((chapterId) => {
    setProgress((prev) => ({ ...prev, [chapterId]: !prev[chapterId] }));
  }, [setProgress]);

  const toggleBookmark = useCallback((chapterId, blockIdx, label) => {
    setBookmarks((prev) => {
      const key = `${chapterId}:${blockIdx}`;
      const next = { ...prev };
      if (next[key]) {
        delete next[key];
      } else {
        next[key] = { chapterId, blockIdx, label, ts: Date.now() };
      }
      return next;
    });
  }, [setBookmarks]);

  const markAllDoneCelebrated = useCallback(() => {
    setAllDoneCelebrated(true);
  }, [setAllDoneCelebrated]);

  const searchIndex = useMemo(() => buildSearchIndex(chapters), [chapters]);

  const searchResults = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.trim().toLowerCase();
    return searchIndex
      .filter((item) => item.text.toLowerCase().includes(q))
      .map((item) => {
        const idx = item.text.toLowerCase().indexOf(q);
        const start = Math.max(0, idx - 35);
        const snippet =
          (start > 0 ? "…" : "") +
          item.text.slice(start, idx + q.length + 45) +
          (idx + q.length + 45 < item.text.length ? "…" : "");
        return { ...item, snippet };
      })
      .slice(0, 60);
  }, [query, searchIndex]);

  const activeChapter = chapters.find((c) => c.id === activeId) || chapters[0];

  // Keyboard shortcuts: ← → for chapter nav in reader, / to focus search, Esc to clear search/close mobile sidebar
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = (e.target.tagName || "").toLowerCase();
      const isTyping = tag === "input" || tag === "textarea";

      if (e.key === "/" && !isTyping) {
        e.preventDefault();
        const el = document.getElementById("global-search-input");
        if (el) el.focus();
        return;
      }
      if (e.key === "Escape") {
        if (isTyping) e.target.blur();
        setMobileOpen(false);
        return;
      }
      if (isTyping) return;

      if (view === "reader") {
        const idx = chapters.findIndex((c) => c.id === activeChapter.id);
        if (e.key === "ArrowRight" && idx < chapters.length - 1) {
          setActiveId(chapters[idx + 1].id);
          play("navigate");
        } else if (e.key === "ArrowLeft" && idx > 0) {
          setActiveId(chapters[idx - 1].id);
          play("navigate");
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [view, activeChapter, chapters, play]);

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#FAF7F0", fontFamily: "'Inter', 'Noto Sans Devanagari', sans-serif" }}>
      {showSplash && <SplashScreen onDone={handleSplashDone} play={play} t={t} />}

      <Sidebar
        chapters={chapters}
        activeId={activeId}
        setActiveId={setActiveId}
        progress={progress}
        query={query}
        setQuery={setQuery}
        searchResults={searchResults}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        view={view}
        setView={setView}
        muted={muted}
        toggleMuted={toggleMuted}
        play={play}
        t={t}
        lang={lang}
        toggleLang={toggleLang}
      />

      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", zIndex: 40 }}
        />
      )}

      <main style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
        <div
          className="mobile-topbar"
          style={{
            display: "none", alignItems: "center", gap: "0.7rem", padding: "0.8rem 1rem",
            borderBottom: "1px solid #E2E6EC", background: "#FFFFFF", position: "sticky", top: 0, zIndex: 30
          }}
        >
          <button onClick={() => setMobileOpen(true)} style={{ background: "none", border: "none", cursor: "pointer", color: "#1C1F26" }}>
            <Menu size={22} />
          </button>
          <span style={{ fontFamily: "'Source Serif 4', 'Noto Sans Devanagari', serif", fontWeight: 700, color: "#1C1F26" }}>{t("appName")}</span>
        </div>

        <div style={{ flex: 1 }}>
          {view === "home" ? (
            <HomeView chapters={chapters} progress={progress} setActiveId={setActiveId} setView={setView} play={play} t={t} lang={lang} />
          ) : view === "bookmarks" ? (
            <BookmarksView bookmarks={bookmarks} chapters={chapters} setActiveId={setActiveId} setView={setView} play={play} t={t} />
          ) : (
            <ReaderView
              chapter={activeChapter}
              chapters={chapters}
              progress={progress}
              toggleComplete={toggleComplete}
              bookmarks={bookmarks}
              toggleBookmark={toggleBookmark}
              query={query}
              setActiveId={(id) => { setActiveId(id); setView("reader"); }}
              setView={setView}
              play={play}
              allDoneCelebrated={allDoneCelebrated}
              markAllDoneCelebrated={markAllDoneCelebrated}
              t={t}
              lang={lang}
            />
          )}
        </div>

        <footer style={{
          textAlign: "center", padding: "1.4rem 1rem", borderTop: "1px solid #E2E6EC",
          fontSize: "0.78rem", color: "#6B7587", letterSpacing: "0.02em"
        }}>
          {t("footerCredit")} <span style={{ color: "#3B4A63", fontWeight: 600 }}>Ujwal Dhakal</span>
        </footer>
      </main>
    </div>
  );
}
