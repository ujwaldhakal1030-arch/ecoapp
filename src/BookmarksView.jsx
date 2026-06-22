import React from "react";
import { BookmarkCheck } from "lucide-react";

export default function BookmarksView({ bookmarks, chapters, setActiveId, setView, play, t }) {
  const list = Object.values(bookmarks).sort((a, b) => b.ts - a.ts);

  return (
    <div style={{ maxWidth: "780px", margin: "0 auto", padding: "3rem 2rem 5rem" }}>
      <h1 style={{ fontFamily: "'Source Serif 4', 'Noto Sans Devanagari', Georgia, serif", fontSize: "2rem", fontWeight: 700, color: "#1C1F26", marginBottom: "0.4rem" }}>
        {t("savedLines")}
      </h1>
      <p style={{ color: "#5A6478", marginBottom: "2rem" }}>
        {list.length === 0 ? t("noBookmarksYet") : t("bookmarkedItems", list.length)}
      </p>
      <div style={{ display: "grid", gap: "0.6rem" }}>
        {list.map((b, i) => {
          const ch = chapters.find((c) => c.id === b.chapterId);
          return (
            <button
              key={i}
              onClick={() => {
                setActiveId(b.chapterId);
                setView("reader");
                play("navigate");
                setTimeout(() => {
                  const el = document.getElementById(`block-${b.chapterId}-${b.blockIdx}`);
                  if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
                }, 80);
              }}
              style={{
                display: "flex", alignItems: "center", gap: "0.8rem", textAlign: "left",
                background: "#FFFFFF", border: "1px solid #E2E6EC", borderRadius: "9px",
                padding: "0.8rem 1.1rem", cursor: "pointer"
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#3B6FE0")}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#E2E6EC")}
            >
              <BookmarkCheck size={17} color="#3B6FE0" style={{ flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: "0.68rem", color: "#6B7587", fontWeight: 700, textTransform: "uppercase" }}>
                  {t("chapterWord")} {b.chapterId}{ch ? ` · ${ch.title}` : ""}
                </div>
                <div style={{ fontSize: "0.94rem", color: "#1C1F26", marginTop: "0.15rem" }}>{b.label}</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
