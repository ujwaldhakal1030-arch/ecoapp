import React from "react";
import { Bookmark, BookmarkCheck } from "lucide-react";

function highlightMatch(text, query) {
  if (!query) return text;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark style={{ background: "#BBD0F7", color: "#1C1F26", borderRadius: "2px", padding: "0 1px" }}>
        {text.slice(idx, idx + query.length)}
      </mark>
      {text.slice(idx + query.length)}
    </>
  );
}

export default function Block({ block, idx, chapterId, query, bookmarks, toggleBookmark, play, t }) {
  const key = `${chapterId}:${idx}`;
  const isBookmarked = !!bookmarks[key];

  const handleBookmark = (label) => {
    toggleBookmark(chapterId, idx, label);
    play(isBookmarked ? "bookmarkOff" : "bookmark");
  };

  const BookmarkBtn = ({ label }) => (
    <button
      onClick={() => handleBookmark(label)}
      aria-label={isBookmarked ? t("removeBookmark") : t("addBookmark")}
      className="bookmark-btn"
      style={{
        background: "none", border: "none", cursor: "pointer", padding: "4px",
        color: isBookmarked ? "#3B6FE0" : "#CBD2DD", flexShrink: 0,
        opacity: isBookmarked ? 1 : 0, transition: "opacity 0.15s, transform 0.15s"
      }}
      onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.85)")}
      onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      {isBookmarked ? <BookmarkCheck size={16} fill="#3B6FE0" /> : <Bookmark size={16} />}
    </button>
  );

  if (block.type === "h2") {
    return (
      <div className="block-row group" id={`block-${chapterId}-${idx}`}>
        <h2 style={{
          fontFamily: "'Source Serif 4', 'Noto Sans Devanagari', Georgia, serif", fontSize: "1.5rem", fontWeight: 700,
          color: "#1C1F26", marginTop: "2.2rem", marginBottom: "0.9rem",
          borderBottom: "2px solid #BBD0F7", paddingBottom: "0.4rem", display: "flex",
          alignItems: "baseline", justifyContent: "space-between", gap: "0.5rem"
        }}>
          <span>{highlightMatch(block.text, query)}</span>
          <BookmarkBtn label={block.text} />
        </h2>
      </div>
    );
  }
  if (block.type === "h3") {
    return (
      <div className="block-row group" id={`block-${chapterId}-${idx}`} style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "0.5rem" }}>
        <h3 style={{
          fontFamily: "'Source Serif 4', 'Noto Sans Devanagari', Georgia, serif", fontSize: "1.18rem", fontWeight: 600,
          color: "#3B4A63", marginTop: "1.5rem", marginBottom: "0.6rem"
        }}>
          {highlightMatch(block.text, query)}
        </h3>
        <BookmarkBtn label={block.text} />
      </div>
    );
  }
  if (block.type === "bullet") {
    return (
      <div className="block-row group" id={`block-${chapterId}-${idx}`} style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem" }}>
        <li style={{
          fontSize: "1rem", lineHeight: 1.75, color: "#2B3344", marginLeft: "1.3rem",
          marginBottom: "0.45rem", listStyleType: "none", position: "relative", flex: 1
        }}>
          <span style={{ position: "absolute", left: "-1.1rem", color: "#3B6FE0", fontWeight: 700 }}>—</span>
          {highlightMatch(block.text, query)}
        </li>
        <BookmarkBtn label={block.text.slice(0, 60)} />
      </div>
    );
  }
  if (block.type === "question") {
    return (
      <div className="block-row group" id={`block-${chapterId}-${idx}`} style={{
        display: "flex", alignItems: "flex-start", gap: "0.5rem",
        marginTop: "1.1rem", marginBottom: "0.15rem"
      }}>
        <p style={{
          fontSize: "1rem", lineHeight: 1.7, color: "#1C1F26", fontWeight: 700, flex: 1,
          background: "#EAF0FD", padding: "0.5rem 0.8rem", borderRadius: "6px",
          borderLeft: "3px solid #3B6FE0"
        }}>
          {highlightMatch(block.text, query)}
        </p>
        <BookmarkBtn label={block.text.slice(0, 60)} />
      </div>
    );
  }
  if (block.type === "table") {
    return (
      <div className="block-row" id={`block-${chapterId}-${idx}`} style={{ margin: "1.2rem 0", overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.92rem" }}>
          <thead>
            <tr>
              {block.header.map((h, i) => (
                <th key={i} style={{
                  background: "#1C1F26", color: "#FAF7F0", textAlign: "left",
                  padding: "0.6rem 0.8rem", fontWeight: 600, border: "1px solid #1C1F26"
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, ri) => (
              <tr key={ri} style={{ background: ri % 2 === 1 ? "#F2F5FA" : "#FFFFFF" }}>
                {row.map((cell, ci) => (
                  <td key={ci} style={{ padding: "0.55rem 0.8rem", border: "1px solid #E3E7EE", color: "#2B3344", lineHeight: 1.5 }}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  return (
    <div className="block-row group" id={`block-${chapterId}-${idx}`} style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem" }}>
      <p style={{ fontSize: "1.02rem", lineHeight: 1.8, color: "#2B3344", marginBottom: "0.7rem", flex: 1 }}>
        {highlightMatch(block.text, query)}
      </p>
      <BookmarkBtn label={block.text.slice(0, 60)} />
    </div>
  );
}
