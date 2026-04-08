"use client";

import anime from "animejs";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { MONTH_NAMES } from "@/lib/calendarUtils";
import { pickStyle } from "@/lib/cssModule";
import { MONTH_IMAGE_FRAMES, MONTH_IMAGES } from "@/lib/monthImages";
import styles from "@/styles/calendar.module.css";

type HeroImageProps = {
  year: number;
  month: number;
  onNext: () => void;
  onPrev: () => void;
  onSelectMonth: (nextMonth: number, nextYear: number) => void;
  onToday: () => void;
};

export default function HeroImage({
  year,
  month,
  onNext,
  onPrev,
  onSelectMonth,
  onToday,
}: HeroImageProps) {
  const flipRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [menuYear, setMenuYear] = useState(year);
  const imageFrame = MONTH_IMAGE_FRAMES[month] ?? { objectPosition: "center 40%" };

  useEffect(() => {
    setMenuYear(year);
  }, [year]);

  useEffect(() => {
    return () => {
      if (flipRef.current) {
        anime.remove(flipRef.current);
      }

      if (menuRef.current) {
        anime.remove(menuRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const handleDocumentMouseDown = (event: MouseEvent) => {
      const target = event.target as Node;

      if (
        menuRef.current &&
        !menuRef.current.contains(target) &&
        menuToggleRef.current &&
        !menuToggleRef.current.contains(target)
      ) {
        setIsMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleDocumentMouseDown);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleDocumentMouseDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isMenuOpen || !menuRef.current) {
      return;
    }

    anime.remove(menuRef.current);
    anime({
      targets: menuRef.current,
      opacity: [0, 1],
      translateY: [-10, 0],
      duration: 220,
      easing: "easeOutQuad",
    });
  }, [isMenuOpen]);

  const runFlip = (onUpdate: () => void) => {
    if (!flipRef.current || isAnimating) {
      return;
    }

    const target = flipRef.current;
    setIsAnimating(true);
    anime.remove(target);

    anime({
      targets: target,
      rotateX: -90,
      duration: 320,
      easing: "easeInQuad",
      complete: () => {
        target.style.opacity = "0";
        onUpdate();

        requestAnimationFrame(() => {
          anime({
            targets: target,
            rotateX: [90, 0],
            opacity: [0, 1],
            easing: "easeOutQuad",
            complete: () => {
              setIsAnimating(false);
            },
          });
        });
      },
    });
  };

  const closeMonthMenu = () => {
    if (!menuRef.current) {
      setIsMenuOpen(false);
      return;
    }

    anime.remove(menuRef.current);
    anime({
      targets: menuRef.current,
      opacity: [1, 0],
      translateY: [0, -10],
      duration: 160,
      easing: "easeInQuad",
      complete: () => setIsMenuOpen(false),
    });
  };

  const toggleMonthMenu = () => {
    if (isMenuOpen) {
      closeMonthMenu();
      return;
    }

    setMenuYear(year);
    setIsMenuOpen(true);
  };

  const handleMonthSelect = (nextMonth: number) => {
    closeMonthMenu();
    runFlip(() => {
      onSelectMonth(nextMonth, menuYear);
    });
  };

  const handleJumpToday = () => {
    closeMonthMenu();
    runFlip(() => {
      onToday();
    });
  };

  return (
    <div className={`${pickStyle(styles, "heroFrame", "hero-frame")} relative`}>
      <button
        ref={menuToggleRef}
        type="button"
        className={pickStyle(styles, "monthMenuToggle", "month-menu-toggle")}
        onClick={toggleMonthMenu}
        aria-label="Open month menu"
        aria-expanded={isMenuOpen}
      >
        Change Month
      </button>

      {isMenuOpen ? (
        <div ref={menuRef} className={pickStyle(styles, "monthMenu", "month-menu")}>
          <div className={pickStyle(styles, "monthMenuHeader", "month-menu-header")}>
            <button
              type="button"
              className={pickStyle(styles, "monthMenuYear", "month-menu-year")}
              onClick={() => setMenuYear((previousYear) => previousYear - 1)}
              aria-label="Previous year"
            >
              −
            </button>
            <strong>{menuYear}</strong>
            <button
              type="button"
              className={pickStyle(styles, "monthMenuYear", "month-menu-year")}
              onClick={() => setMenuYear((previousYear) => previousYear + 1)}
              aria-label="Next year"
            >
              +
            </button>
          </div>

          <div className={pickStyle(styles, "monthMenuGrid", "month-menu-grid")}>
            {MONTH_NAMES.map((name, monthIndex) => {
              const isCurrentSelection = year === menuYear && month === monthIndex;

              return (
                <button
                  key={name}
                  type="button"
                  className={`${pickStyle(styles, "monthMenuItem", "month-menu-item")} ${
                    isCurrentSelection
                      ? pickStyle(styles, "monthMenuItemActive", "month-menu-item-active")
                      : ""
                  }`}
                  onClick={() => handleMonthSelect(monthIndex)}
                >
                  {name.slice(0, 3)}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className={pickStyle(styles, "monthMenuToday", "month-menu-today")}
            onClick={handleJumpToday}
          >
            Jump to Current Month
          </button>
        </div>
      ) : null}

      <button
        type="button"
        className={`${pickStyle(styles, "heroNavButton", "hero-nav-button")} ${pickStyle(styles, "heroPrev", "hero-prev")}`}
        onClick={() => runFlip(onPrev)}
        disabled={isAnimating}
        aria-label="Previous month"
      >
        ‹
      </button>

      <div
        ref={flipRef}
        className={`${pickStyle(styles, "heroFlip", "hero-flip")} h-56 md:h-72`}
        style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
      >
        <Image
          src={MONTH_IMAGES[month]}
          alt={MONTH_NAMES[month]}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 920px"
          style={{ objectFit: "cover", objectPosition: imageFrame.objectPosition }}
        />
        <div className={pickStyle(styles, "heroTriangle", "hero-triangle")} aria-hidden="true" />
        <div className={pickStyle(styles, "heroChevron", "hero-chevron")} aria-hidden="true" />
        <div className={pickStyle(styles, "heroCutout", "hero-cutout")} aria-hidden="true" />

        <div className={pickStyle(styles, "heroLabel", "hero-label")}>
          <span className={pickStyle(styles, "yearLabel", "year-label")}>{year}</span>
          <span className={pickStyle(styles, "monthName", "month-name")}>{MONTH_NAMES[month]}</span>
        </div>
      </div>

      <button
        type="button"
        className={`${pickStyle(styles, "heroNavButton", "hero-nav-button")} ${pickStyle(styles, "heroNext", "hero-next")}`}
        onClick={() => runFlip(onNext)}
        disabled={isAnimating}
        aria-label="Next month"
      >
        ›
      </button>
    </div>
  );
}