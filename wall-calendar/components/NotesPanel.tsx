"use client";

import anime from "animejs";
import { useEffect, useRef, useState } from "react";

import { MONTH_NAMES } from "@/lib/calendarUtils";
import { pickStyle } from "@/lib/cssModule";
import { useNotes } from "@/hooks/useNotes";
import styles from "@/styles/calendar.module.css";

type NotesPanelProps = {
  year: number;
  month: number;
};

export default function NotesPanel({ year, month }: NotesPanelProps) {
  const noteLimit = 500;
  const [isOpen, setIsOpen] = useState(true);
  const panelRef = useRef<HTMLDivElement>(null);
  const savedRef = useRef<HTMLSpanElement>(null);
  const { text, setText, saved } = useNotes(year, month);
  const isSaving = text.length > 0 && !saved;
  const progress = Math.min(100, Math.round((text.length / noteLimit) * 100));

  useEffect(() => {
    if (window.innerWidth < 768) {
      setIsOpen(false);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (panelRef.current) {
        anime.remove(panelRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!saved || !savedRef.current) {
      return;
    }

    const animation = anime({
      targets: savedRef.current,
      opacity: [0, 1, 1, 0],
      duration: 2000,
      easing: "linear",
    });

    return () => {
      animation.pause();
    };
  }, [saved]);

  const toggle = () => {
    if (isOpen) {
      if (!panelRef.current) {
        setIsOpen(false);
        return;
      }

      anime({
        targets: panelRef.current,
        translateX: [0, -30],
        opacity: [1, 0],
        duration: 280,
        easing: "easeInCubic",
        complete: () => setIsOpen(false),
      });
      return;
    }

    setIsOpen(true);
    requestAnimationFrame(() => {
      if (!panelRef.current) {
        return;
      }

      anime({
        targets: panelRef.current,
        translateX: [-30, 0],
        opacity: [0, 1],
        duration: 320,
        easing: "easeOutCubic",
      });
    });
  };

  return (
    <div className={`${pickStyle(styles, "notesCol", "notes-col")} w-full mb-3 md:mb-0`}>
      <div className={pickStyle(styles, "notesHeader", "notes-header")}>
        <div className={pickStyle(styles, "notesTitleWrap", "notes-title-wrap")}>
          <p className={pickStyle(styles, "notesTitle", "notes-title")}>{MONTH_NAMES[month]} COMMAND NOTES</p>
          <p className={pickStyle(styles, "notesSubtitle", "notes-subtitle")}>Local auto-sync active</p>
        </div>

        <div className={pickStyle(styles, "notesHeaderActions", "notes-header-actions")}>
          <span className={pickStyle(styles, "notesStatus", "notes-status")}>
            {isSaving ? "SYNCING" : "LIVE"}
          </span>

          <button
            type="button"
            className={pickStyle(styles, "notesToggle", "notes-toggle")}
            onClick={toggle}
            aria-label="Toggle notes panel"
            aria-expanded={isOpen}
          >
            ✎
          </button>
        </div>
      </div>

      {isOpen ? (
        <div ref={panelRef} className={pickStyle(styles, "notesPanel", "notes-panel")}>
          <div className={pickStyle(styles, "notesTopMeta", "notes-top-meta")}>
            <span className={pickStyle(styles, "notesChip", "notes-chip")}>{MONTH_NAMES[month].slice(0, 3)} {year}</span>
            <span className={pickStyle(styles, "notesChipMuted", "notes-chip-muted")}>Neural Draft</span>
          </div>

          <textarea
            className={pickStyle(styles, "notesTextarea", "notes-textarea")}
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="Plan launches, revision sprints, interview rounds, and key deadlines..."
            rows={6}
            maxLength={noteLimit}
            aria-label="Monthly notes"
          />

          <div className={pickStyle(styles, "notesProgress", "notes-progress")} aria-hidden="true">
            <span
              className={pickStyle(styles, "notesProgressFill", "notes-progress-fill")}
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className={pickStyle(styles, "notesMeta", "notes-meta")}>
            <span className={pickStyle(styles, "notesCount", "notes-count")}>{text.length}/{noteLimit}</span>

            {saved ? (
              <span ref={savedRef} className={pickStyle(styles, "savedBadge", "saved-badge")}>
                Saved ✓
              </span>
            ) : null}

            {isSaving ? <span className={pickStyle(styles, "savingBadge", "saving-badge")}>Saving...</span> : null}
          </div>
        </div>
      ) : (
        <div className={pickStyle(styles, "notesStatic", "notes-static")}>
          <p className={pickStyle(styles, "notesStaticHint", "notes-static-hint")}>Notes dock collapsed</p>
          <div className={pickStyle(styles, "notesStaticLine", "notes-static-line")} />
          <div className={pickStyle(styles, "notesStaticLine", "notes-static-line")} />
          <div className={pickStyle(styles, "notesStaticLine", "notes-static-line")} />
        </div>
      )}
    </div>
  );
}