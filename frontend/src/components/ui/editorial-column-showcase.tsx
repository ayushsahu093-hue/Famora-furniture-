'use client';

import * as React from 'react';
import { useReducedMotion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import './editorial-column-showcase.css';

export interface ShowcaseSection {
  id: string;
  labelTop: string;
  labelBottom: string;
  description: string;
  backgroundImage: string;
  thumbnailImage: string;
  objectPosition?: string;
}

export interface EditorialColumnShowcaseProps
  extends Omit<React.HTMLAttributes<HTMLElement>, 'onChange'> {
  brandName?: string;
  taglineTop?: string;
  taglineBottom?: string;
  headlineTop?: string;
  headlineBottom?: string;
  ctaLabel?: string;
  scrollHintLabel?: string;
  sections?: ShowcaseSection[];
  activeId?: string | null;
  defaultActiveId?: string | null;
  onActiveChange?: (id: string | null) => void;
  showCustomCursor?: boolean;
  theme?: 'auto' | 'light' | 'dark';
}

const imageBase = `${import.meta.env.BASE_URL}images/`;

export const DEFAULT_SHOWCASE_SECTIONS: ShowcaseSection[] = [
  {
    id: 'approach',
    labelTop: 'OUR',
    labelBottom: 'APPROACH',
    description:
      'Driven by a quiet dedication to refining how people experience seating, our studio approach balances sculptural geometry, tactile materiality, and ergonomic poise.',
    backgroundImage: `${imageBase}approach.jpg`,
    thumbnailImage: `${imageBase}approach-detail.jpg`,
    objectPosition: 'center center',
  },
  {
    id: 'technology',
    labelTop: 'OUR',
    labelBottom: 'TECHNOLOGY',
    description:
      'Guided by the belief that precision engineering elevates everyday comfort, we continually develop bentwood and composite joinery for timeless silhouettes.',
    backgroundImage: `${imageBase}technology.jpg`,
    thumbnailImage: `${imageBase}technology-detail.jpg`,
    objectPosition: 'center 55%',
  },
  {
    id: 'story',
    labelTop: 'OUR',
    labelBottom: 'STORY',
    description:
      'Founded by a collective of industrial designers, craftspeople, and architects united by a single ambition: turning functional seating into calm sculptural objects.',
    backgroundImage: `${imageBase}story.jpg`,
    thumbnailImage: `${imageBase}story-detail.jpg`,
    objectPosition: 'center center',
  },
  {
    id: 'design-team',
    labelTop: 'OUR',
    labelBottom: 'DESIGN TEAM',
    description:
      'Brought together by a shared respect for proportion and craft, our studio team shapes every detail from initial hand sketches to finished gallery pieces.',
    backgroundImage: `${imageBase}design-team.jpg`,
    thumbnailImage: `${imageBase}design-team-detail.jpg`,
    objectPosition: 'center 45%',
  },
];

function FormeraLogoMark({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 28 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M8.5 1.5C11.15 1.5 13.4 3.05 14 5.25C14.6 3.05 16.85 1.5 19.5 1.5C23.09 1.5 26 4.41 26 8C26 11.15 23.75 13.78 20.76 14.37C20.92 14.88 21 15.43 21 16C21 19.59 17.87 22.5 14 22.5C10.13 22.5 7 19.59 7 16C7 15.43 7.08 14.88 7.24 14.37C4.25 13.78 2 11.15 2 8C2 4.41 4.91 1.5 8.5 1.5ZM14 14.4C15.93 14.4 17.5 12.83 17.5 10.9C17.5 8.97 15.93 7.4 14 7.4C12.07 7.4 10.5 8.97 10.5 10.9C10.5 12.83 12.07 14.4 14 14.4Z"
        fill="currentColor"
      />
    </svg>
  );
}

function AsteriskCursorSvg({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <g fill="currentColor">
        <rect x="12.1" y="2.5" width="3.8" height="23" rx="0.4" />
        <rect
          x="12.1"
          y="2.5"
          width="3.8"
          height="23"
          rx="0.4"
          transform="rotate(60 14 14)"
        />
        <rect
          x="12.1"
          y="2.5"
          width="3.8"
          height="23"
          rx="0.4"
          transform="rotate(120 14 14)"
        />
      </g>
    </svg>
  );
}

export const EditorialColumnShowcase = React.forwardRef<
  HTMLElement,
  EditorialColumnShowcaseProps
>(function EditorialColumnShowcase(
  {
    brandName = 'Formera',
    taglineTop = 'Where Form',
    taglineBottom = 'Meets Quiet Craft',
    headlineTop = 'SCULPTING COMFORT',
    headlineBottom = 'WITH EVERY CURVE',
    ctaLabel = 'EXPLORE COLLECTION',
    scrollHintLabel = 'Next story',
    sections = DEFAULT_SHOWCASE_SECTIONS,
    activeId: controlledActiveId,
    defaultActiveId = null,
    onActiveChange,
    showCustomCursor = true,
    theme = 'auto',
    className,
    style,
    onKeyDown,
    onPointerMove,
    onPointerLeave,
    onPointerDown,
    onPointerUp,
    ...rest
  },
  forwardedRef
) {
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = React.useState(false);
  const [uncontrolledActiveId, setUncontrolledActiveId] = React.useState<string | null>(
    defaultActiveId
  );
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);
  const [leavingId, setLeavingId] = React.useState<string | null>(null);
  const [cursorPressed, setCursorPressed] = React.useState(false);

  const stageRef = React.useRef<HTMLElement | null>(null);
  const cursorRef = React.useRef<HTMLDivElement>(null);
  const exploreRef = React.useRef<HTMLButtonElement>(null);
  const storyTitleRef = React.useRef<HTMLHeadingElement>(null);
  const restoreFocusRef = React.useRef<string | null>(null);
  const overviewButtons = React.useRef(new Map<string, HTMLButtonElement>());
  const leaveTimerRef = React.useRef<number | null>(null);

  const setMergedRef = React.useCallback(
    (node: HTMLElement | null) => {
      stageRef.current = node;
      if (typeof forwardedRef === 'function') {
        const cleanup = (forwardedRef as React.RefCallback<HTMLElement>)(node);
        if (typeof cleanup === 'function') {
          return () => {
            stageRef.current = null;
            cleanup();
          };
        }
      } else if (forwardedRef) {
        forwardedRef.current = node;
      }
    },
    [forwardedRef]
  );

  const activeId =
    controlledActiveId !== undefined ? controlledActiveId : uncontrolledActiveId;

  const updateActiveId = React.useCallback(
    (nextId: string | null) => {
      if (controlledActiveId === undefined) {
        setUncontrolledActiveId(nextId);
      }
      onActiveChange?.(nextId);
    },
    [controlledActiveId, onActiveChange]
  );

  React.useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  React.useEffect(() => {
    return () => {
      if (leaveTimerRef.current !== null) {
        window.clearTimeout(leaveTimerRef.current);
      }
    };
  }, []);

  const safeSections = sections.length > 0 ? sections : DEFAULT_SHOWCASE_SECTIONS;
  const colCount = safeSections.length;
  const activeIndex = safeSections.findIndex((s) => s.id === activeId);
  const activeSection = activeIndex >= 0 ? safeSections[activeIndex] : null;
  const isExpanded = activeSection !== null;
  const nextSection = safeSections[(activeIndex + 1) % colCount];

  React.useLayoutEffect(() => {
    if (restoreFocusRef.current === null) return;
    const target = isExpanded
      ? storyTitleRef.current
      : overviewButtons.current.get(restoreFocusRef.current) ?? exploreRef.current;
    target?.focus({ preventScroll: true });
    if (!isExpanded) restoreFocusRef.current = null;
  }, [isExpanded]);

  const getNextSectionId = React.useCallback(
    (currentIdx: number) => safeSections[(currentIdx + 1) % colCount].id,
    [safeSections, colCount]
  );

  const handleColumnEnter = React.useCallback(
    (id: string) => {
      if (isExpanded) return;
      if ((hoveredId || leavingId === id) && leaveTimerRef.current !== null) {
        window.clearTimeout(leaveTimerRef.current);
        leaveTimerRef.current = null;
      }
      if (leavingId === id) setLeavingId(null);
      if (hoveredId && hoveredId !== id) {
        setLeavingId(hoveredId);
        leaveTimerRef.current = window.setTimeout(() => {
          setLeavingId(null);
        }, 620);
      }
      setHoveredId(id);
    },
    [isExpanded, hoveredId, leavingId]
  );

  const handleGridLeave = React.useCallback(() => {
    if (isExpanded) return;
    if (hoveredId) {
      setLeavingId(hoveredId);
      if (leaveTimerRef.current !== null) {
        window.clearTimeout(leaveTimerRef.current);
      }
      leaveTimerRef.current = window.setTimeout(() => {
        setLeavingId(null);
      }, 620);
    }
    setHoveredId(null);
  }, [isExpanded, hoveredId]);

  const handleSelectSection = React.useCallback(
    (id: string) => {
      updateActiveId(id);
      setHoveredId(id);
      setLeavingId(null);
    },
    [updateActiveId]
  );

  const handleCollapse = React.useCallback(() => {
    if (activeSection) restoreFocusRef.current ??= activeSection.id;
    setHoveredId(null);
    updateActiveId(null);
  }, [activeSection, updateActiveId]);

  const handleExploreClick = React.useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      if (!activeSection) {
        restoreFocusRef.current = '';
        handleSelectSection(safeSections[0].id);
      } else {
        handleSelectSection(getNextSectionId(activeIndex));
      }
    },
    [activeSection, activeIndex, safeSections, handleSelectSection, getNextSectionId]
  );

  const handleNextStory = React.useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      if (activeIndex >= 0) {
        handleSelectSection(getNextSectionId(activeIndex));
      }
    },
    [activeIndex, handleSelectSection, getNextSectionId]
  );

  function handleKeyDown(e: React.KeyboardEvent<HTMLElement>) {
    onKeyDown?.(e);
    if (!isExpanded || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      handleCollapse();
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const step = e.key === 'ArrowRight' ? 1 : -1;
      handleSelectSection(safeSections[(activeIndex + step + colCount) % colCount].id);
    }
  }

  const handlePointerMove = React.useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      onPointerMove?.(e);
      const cursor = cursorRef.current;
      if (!cursor || e.pointerType !== 'mouse' || !stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      cursor.style.transform = `translate3d(${e.clientX - rect.left}px, ${e.clientY - rect.top}px, 0) translate(-50%, -50%)`;
      cursor.style.opacity = '1';
    },
    [onPointerMove]
  );

  const handlePointerLeave = React.useCallback((e: React.PointerEvent<HTMLElement>) => {
    onPointerLeave?.(e);
    if (cursorRef.current) cursorRef.current.style.opacity = '0';
    setCursorPressed(false);
    handleGridLeave();
  }, [handleGridLeave, onPointerLeave]);

  const getClipPath = (idx: number, id: string): string => {
    const colWidth = 100 / colCount;
    const leftPct = idx * colWidth;
    const rightPct = (colCount - 1 - idx) * colWidth;

    if (activeId === id) {
      return 'inset(0% 0% 0% 0%)';
    }
    if (isExpanded) {
      return `inset(100% ${rightPct}% 0% ${leftPct}%)`;
    }
    if (hoveredId === id) {
      return `inset(0% ${rightPct}% 0% ${leftPct}%)`;
    }
    if (leavingId === id) {
      return `inset(0% ${rightPct}% 100% ${leftPct}%)`;
    }
    return `inset(100% ${rightPct}% 0% ${leftPct}%)`;
  };

  const themeSurfaceClasses =
    theme === 'dark'
      ? 'bg-zinc-950 text-zinc-50'
      : theme === 'light'
      ? 'bg-white text-zinc-950'
      : 'bg-white text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50';

  const dividerClasses =
    theme === 'dark'
      ? 'bg-zinc-800'
      : theme === 'light'
      ? 'bg-zinc-200'
      : 'bg-zinc-200 dark:bg-zinc-800';

  const pillIdleClasses =
    theme === 'dark'
      ? 'border-zinc-300 text-zinc-50 hover:bg-zinc-50 hover:border-zinc-50 hover:text-zinc-950'
      : theme === 'light'
      ? 'border-zinc-800 text-zinc-950 hover:bg-zinc-950 hover:border-zinc-950 hover:text-white'
      : 'border-zinc-800 text-zinc-950 hover:bg-zinc-950 hover:border-zinc-950 hover:text-white dark:border-zinc-300 dark:text-zinc-50 dark:hover:bg-zinc-50 dark:hover:border-zinc-50 dark:hover:text-zinc-950';

  const titleIdleClasses =
    theme === 'dark'
      ? 'text-zinc-100'
      : theme === 'light'
      ? 'text-zinc-950'
      : 'text-zinc-950 dark:text-zinc-100';

  const cursorColorClasses =
    theme === 'dark'
      ? 'text-zinc-100'
      : theme === 'light'
      ? 'text-zinc-950'
      : 'text-zinc-950 dark:text-zinc-100';

  const dur = prefersReducedMotion ? '0.01ms' : undefined;

  return (
    <section
      ref={setMergedRef}
      data-expanded={isExpanded}
      data-theme={theme}
      className={cn(
        'editorial-showcase relative isolate w-full aspect-[648/407] overflow-hidden select-none',
        themeSurfaceClasses,
        showCustomCursor && !prefersReducedMotion && 'editorial-showcase--custom-cursor',
        className
      )}
      style={{ containerType: 'inline-size', '--section-count': colCount, ...style } as React.CSSProperties}
      onKeyDown={handleKeyDown}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={(e) => {
        onPointerDown?.(e);
        if (e.pointerType === 'mouse') setCursorPressed(true);
      }}
      onPointerUp={(e) => {
        onPointerUp?.(e);
        setCursorPressed(false);
      }}
      aria-label={`${brandName} showcase`}
      {...rest}
    >
      {/* Full-bleed Clipped Photo Layers */}
      {safeSections.map((section, idx) => {
        const isActive = activeId === section.id;
        const isHovered = !isExpanded && hoveredId === section.id;
        return (
          <div
            key={section.id}
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute inset-0 overflow-hidden bg-stone-700 will-change-[clip-path]',
              isActive ? 'z-[3]' : isHovered ? 'z-[2]' : 'z-[1]'
            )}
            style={{
              clipPath: getClipPath(idx, section.id),
              transition: `clip-path ${dur ?? '720ms'} cubic-bezier(0.76, 0, 0.24, 1)`,
            }}
          >
            <img
              src={section.backgroundImage}
              alt=""
              decoding="async"
              className="block h-full w-full object-cover"
              style={{
                objectPosition: section.objectPosition ?? 'center center',
                transform: isActive ? 'scale(1)' : 'scale(1.03)',
                transition: `transform ${dur ?? '900ms'} cubic-bezier(0.22, 1, 0.36, 1)`,
              }}
            />
            <div className={cn('editorial-showcase__hover-scrim absolute inset-0', isActive && 'opacity-0')} />
          </div>
        );
      })}

      {/* Editorial Legibility Scrim */}
      <div
        aria-hidden="true"
        className="editorial-showcase__scrim pointer-events-none absolute inset-0 z-[4]"
        style={{
          opacity: isExpanded ? 1 : 0,
          transition: `opacity ${dur ?? '550ms'} ease`,
        }}
      />

      {/* Vertical Grid Dividers */}
      <div
        aria-hidden="true"
        className="editorial-showcase__dividers pointer-events-none absolute inset-0 z-[5]"
        style={{
          opacity: isExpanded ? 0 : 1,
          transition: `opacity ${dur ?? '420ms'} ease`,
        }}
      >
        {safeSections.slice(1).map((section, i) => (
          <div
            key={section.id}
            className={cn('absolute top-0 bottom-0 w-px', dividerClasses)}
            style={{ left: `${((i + 1) * 100) / colCount}%` }}
          />
        ))}
      </div>

      {/* 4 Interactive Column Hit Areas */}
      {!isExpanded && (
        <div
          className="editorial-showcase__columns absolute inset-0 z-[10] grid"
        >
          {safeSections.map((section) => (
            <button
              key={section.id}
              ref={(node) => {
                if (node) overviewButtons.current.set(section.id, node);
                else overviewButtons.current.delete(section.id);
              }}
              type="button"
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') handleColumnEnter(section.id);
              }}
              onFocus={(e) => {
                if (e.currentTarget.matches(':focus-visible')) handleColumnEnter(section.id);
              }}
              onBlur={handleGridLeave}
              onClick={() => {
                restoreFocusRef.current = section.id;
                handleSelectSection(section.id);
              }}
              aria-label={`${section.labelTop} ${section.labelBottom}`}
              className="editorial-showcase__column relative h-full w-full cursor-inherit border-0 bg-transparent text-left focus-visible:-outline-offset-4"
            >
              <span className="editorial-showcase__card" aria-hidden="true">
                <img src={section.thumbnailImage} alt="" decoding="async" />
                <span className="editorial-showcase__card-label">
                  {section.labelTop}<br />{section.labelBottom}
                </span>
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Expanded Backdrop Click-to-Collapse */}
      {isExpanded && (
        <button
          type="button"
          onClick={handleCollapse}
          tabIndex={-1}
          aria-hidden="true"
          className="absolute inset-0 z-[18] cursor-inherit border-0 bg-transparent p-0"
        />
      )}

      {/* Top Chrome Overlay */}
      <header
        className={cn(
          'pointer-events-none absolute inset-0 z-[20] transition-colors duration-500',
          isExpanded && 'text-white'
        )}
      >
        {/* Brand Lockup */}
        <button
          type="button"
          onClick={handleCollapse}
          aria-label={isExpanded ? 'Return to column overview' : `${brandName} overview`}
          className="editorial-showcase__brand pointer-events-auto absolute inline-flex cursor-inherit items-center border-0 bg-transparent p-0 text-current"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(6px)',
            transition: `opacity ${dur ?? '600ms'} ease 80ms, transform ${
              dur ?? '600ms'
            } cubic-bezier(0.22, 1, 0.36, 1) 80ms`,
          }}
        >
          <FormeraLogoMark className="shrink-0" />
          <span
            style={{
              fontWeight: 400,
              letterSpacing: '-0.005em',
              lineHeight: 1,
            }}
          >
            {brandName}
          </span>
        </button>

        {/* Tagline (Col 2) */}
        <p
          className="editorial-showcase__tagline absolute m-0"
          style={{
            fontWeight: 400,
            lineHeight: 1.28,
            letterSpacing: '-0.005em',
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(6px)',
            transition: `opacity ${dur ?? '600ms'} ease 140ms, transform ${
              dur ?? '600ms'
            } cubic-bezier(0.22, 1, 0.36, 1) 140ms`,
          }}
        >
          {taglineTop}
          <br />
          {taglineBottom}
        </p>

        {/* Hero Headline (Col 3-4) */}
        <div className="editorial-showcase__headline absolute">
          <h1
            className="m-0 uppercase"
            style={{
              fontWeight: 400,
              lineHeight: 1.15,
              letterSpacing: '0.015em',
            }}
          >
            <span className="block overflow-hidden">
              <span
                className="block"
                style={{
                  opacity: mounted ? 1 : 0,
                  transform: mounted ? 'translateY(0)' : 'translateY(24%)',
                  transition: `opacity ${dur ?? '700ms'} ease 120ms, transform ${
                    dur ?? '750ms'
                  } cubic-bezier(0.22, 1, 0.36, 1) 120ms`,
                }}
              >
                {headlineTop}
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                className="block"
                style={{
                  opacity: mounted ? 1 : 0,
                  transform: mounted ? 'translateY(0)' : 'translateY(24%)',
                  transition: `opacity ${dur ?? '700ms'} ease 240ms, transform ${
                    dur ?? '750ms'
                  } cubic-bezier(0.22, 1, 0.36, 1) 240ms`,
                }}
              >
                {headlineBottom}
              </span>
            </span>
          </h1>
        </div>

        {/* Pill CTA Button */}
        <button
          ref={exploreRef}
          type="button"
          onClick={handleExploreClick}
          className={cn(
            'editorial-showcase__explore pointer-events-auto absolute inline-flex cursor-inherit items-center justify-center whitespace-nowrap rounded-full border uppercase transition-colors duration-300',
            isExpanded
              ? 'border-white bg-white text-zinc-950 hover:border-zinc-200 hover:bg-zinc-200'
              : cn('bg-transparent', pillIdleClasses)
          )}
          style={{
            fontWeight: 400,
            letterSpacing: '0.035em',
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'scaleX(1)' : 'scaleX(0.45)',
            transformOrigin: 'left center',
            transition: `background-color 350ms ease, border-color 350ms ease, color 350ms ease, opacity ${
              dur ?? '550ms'
            } ease 320ms, transform ${dur ?? '650ms'} cubic-bezier(0.22, 1, 0.36, 1) 320ms`,
          }}
        >
          {ctaLabel}
        </button>
      </header>

      {/* Idle 4-Column Bottom Titles */}
      <div
        className="editorial-showcase__labels pointer-events-none absolute inset-0 z-[15]"
        aria-hidden="true"
      >
        {safeSections.map((section, idx) => (
          <div
            key={section.id}
            className={cn(
              'absolute uppercase',
              hoveredId === section.id && !isExpanded ? 'text-white' : titleIdleClasses
            )}
            style={{
              left: `${(idx * 100) / colCount + 2.78}%`,
              bottom: '6.14%',
              fontSize: '2.68cqw',
              fontWeight: 400,
              lineHeight: 1.18,
              letterSpacing: '0.012em',
              opacity: mounted && !isExpanded ? 1 : 0,
              transform: mounted && !isExpanded ? 'translateY(0)' : 'translateY(14px)',
              transition: `opacity ${dur ?? '500ms'} ease ${
                isExpanded ? 0 : 180 + idx * 70
              }ms, transform ${dur ?? '620ms'} cubic-bezier(0.22, 1, 0.36, 1) ${
                isExpanded ? 0 : 180 + idx * 70
              }ms`,
            }}
          >
            <div>{section.labelTop}</div>
            <div>{section.labelBottom}</div>
          </div>
        ))}
      </div>

      <div className="editorial-showcase__story">
        {/* Expanded Active Title (Bottom-Left) */}
        <h2
          ref={storyTitleRef}
          tabIndex={-1}
          aria-live="polite"
          className="editorial-showcase__story-title pointer-events-none absolute z-[22] m-0 uppercase text-white"
          style={{
            fontWeight: 400,
            lineHeight: 1.15,
            letterSpacing: '0.012em',
            opacity: isExpanded ? 1 : 0,
            transform: isExpanded ? 'translateY(0)' : 'translateY(16px)',
            transition: `opacity ${dur ?? '550ms'} ease 160ms, transform ${
              dur ?? '650ms'
            } cubic-bezier(0.22, 1, 0.36, 1) 160ms`,
          }}
        >
          {activeSection && (
            <>
              <span className="block">{activeSection.labelTop}</span>
              <span className="block">{activeSection.labelBottom}</span>
            </>
          )}
        </h2>

        {/* Expanded Narrative Description (Col 3 Bottom) */}
        <p
          className="editorial-showcase__description pointer-events-none absolute z-[22] m-0 text-white/95"
          style={{
            fontWeight: 300,
            lineHeight: 1.45,
            letterSpacing: '0.005em',
            opacity: isExpanded ? 1 : 0,
            transform: isExpanded ? 'translateY(0)' : 'translateY(14px)',
            transition: `opacity ${dur ?? '550ms'} ease 220ms, transform ${
              dur ?? '650ms'
            } cubic-bezier(0.22, 1, 0.36, 1) 220ms`,
          }}
        >
          {activeSection ? activeSection.description : ''}
        </p>
      </div>

      {/* Expanded Circular Preview Bubble */}
      <button
        type="button"
        onClick={handleNextStory}
        tabIndex={isExpanded ? 0 : -1}
        aria-hidden={!isExpanded}
        aria-label={`Next story: ${nextSection.labelTop} ${nextSection.labelBottom}`}
        className={cn(
          'editorial-showcase__preview group absolute z-[25] cursor-inherit rounded-full border-0 bg-transparent p-0 text-white',
          isExpanded ? 'pointer-events-auto' : 'pointer-events-none'
        )}
        style={{
          opacity: isExpanded ? 1 : 0,
          transform: isExpanded ? 'scale(1)' : 'scale(0.76)',
          transition: `opacity ${dur ?? '520ms'} ease 180ms, transform ${
            dur ?? '680ms'
          } cubic-bezier(0.22, 1, 0.36, 1) 180ms`,
        }}
      >
        <div className="h-full w-full overflow-hidden rounded-full bg-zinc-100 shadow-[0_12px_32px_rgba(0,0,0,0.22)]">
          {isExpanded && (
            <img
              src={nextSection.thumbnailImage}
              alt=""
              className="block h-full w-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
            />
          )}
        </div>
        <span
          aria-hidden="true"
          className="editorial-showcase__preview-arrow absolute right-[1%] bottom-[2%] flex items-center justify-center rounded-full bg-white text-zinc-950 shadow-md transition-transform duration-300 ease-out motion-safe:group-hover:scale-105"
        >
          <ArrowDownRight aria-hidden="true" />
        </span>
      </button>

      {/* Expanded Scroll Hint CTA (Bottom-Right) */}
      <button
        type="button"
        onClick={handleNextStory}
        tabIndex={isExpanded ? 0 : -1}
        aria-hidden={!isExpanded}
        className={cn(
          'editorial-showcase__next group absolute z-[25] inline-flex cursor-inherit items-center border-0 bg-transparent p-0 text-white/95',
          isExpanded ? 'pointer-events-auto' : 'pointer-events-none'
        )}
        style={{
          fontWeight: 400,
          letterSpacing: '0.005em',
          opacity: isExpanded ? 1 : 0,
          transform: isExpanded ? 'translateY(0)' : 'translateY(10px)',
          transition: `opacity ${dur ?? '500ms'} ease 260ms, transform ${
            dur ?? '600ms'
          } cubic-bezier(0.22, 1, 0.36, 1) 260ms`,
        }}
      >
        <span>{scrollHintLabel}</span>
        <ArrowDownRight
          aria-hidden="true"
          className="transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:translate-y-0.5"
        />
      </button>

      {/* Custom Geometric Asterisk Cursor */}
      {showCustomCursor && !prefersReducedMotion && (
        <div
          ref={cursorRef}
          aria-hidden="true"
          className={cn(
            'editorial-showcase__cursor pointer-events-none absolute top-0 left-0 z-[50] opacity-0 will-change-transform',
            isExpanded || hoveredId ? 'text-white' : cursorColorClasses
          )}
          style={{
            width: '2.95cqw',
            height: '2.95cqw',
            transition: 'opacity 180ms ease',
          }}
        >
          <div
            className="h-full w-full"
            style={{
              transform: cursorPressed
                ? 'scale(0.84) rotate(60deg)'
                : hoveredId || isExpanded
                ? 'scale(1.04) rotate(30deg)'
                : 'scale(1) rotate(0deg)',
              transition: `transform ${dur ?? '280ms'} cubic-bezier(0.22, 1, 0.36, 1)`,
            }}
          >
            <AsteriskCursorSvg className="h-full w-full" />
          </div>
        </div>
      )}
    </section>
  );
});

export const component = EditorialColumnShowcase;
export const Component = EditorialColumnShowcase;
export default EditorialColumnShowcase;
