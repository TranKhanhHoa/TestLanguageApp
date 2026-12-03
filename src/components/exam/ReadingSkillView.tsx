"use client";

import React, { useRef, useState } from "react";
import { Eraser, Highlighter } from "lucide-react";
import { useExamStore } from "@/store/useExamStore";
import { MOCK_EXAM_01 } from "@/data/mockExam01";
import { cn } from "@/lib/utils";
import { MCQQuestionCard } from "./MCQQuestionCard";

interface SelectionPopover {
  passageNumber: number;
  text: string;
  x: number;
  y: number;
}

function renderHighlightedParagraph(
  text: string,
  highlights: string[]
): React.ReactNode {
  if (!highlights.length) return text;

  const validSnippets = highlights.filter((s) => s.trim().length >= 2);
  if (!validSnippets.length) return text;

  // Escape regex characters and sort longest-first so overlapping substrings match cleanly
  const sorted = [...validSnippets].sort((a, b) => b.length - a.length);
  const escaped = sorted.map((s) =>
    s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  );
  const pattern = new RegExp(`(${escaped.join("|")})`, "g");
  const parts = text.split(pattern);

  return parts.map((part, idx) => {
    const isMatch = sorted.some((snippet) => snippet === part);
    if (!isMatch) return <React.Fragment key={idx}>{part}</React.Fragment>;
    return (
      <mark
        key={idx}
        className="bg-butter-highlight text-ink-primary px-0.5 rounded-xs"
      >
        {part}
      </mark>
    );
  });
}

export function ReadingSkillView() {
  const {
    activePart,
    mcqAnswers,
    flaggedQuestions,
    readingHighlights,
    fontSizeScale,
    selectAnswer,
    toggleFlag,
    addReadingHighlight,
    clearReadingHighlights,
  } = useExamStore();

  const passageNumber = (activePart.READING || 1) as 1 | 2 | 3 | 4;
  const activePassage =
    MOCK_EXAM_01.reading.find((p) => p.passageNumber === passageNumber) ??
    MOCK_EXAM_01.reading[0];

  const currentHighlights = readingHighlights[passageNumber] ?? [];
  const passageContainerRef = useRef<HTMLDivElement | null>(null);
  const [popover, setPopover] = useState<SelectionPopover | null>(null);

  const handleTextMouseUp = () => {
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed) {
      setPopover(null);
      return;
    }

    const selectedText = selection.toString().trim();
    if (selectedText.length < 2) {
      setPopover(null);
      return;
    }

    const container = passageContainerRef.current;
    if (!container || !selection.anchorNode || !container.contains(selection.anchorNode)) {
      setPopover(null);
      return;
    }

    const range = selection.getRangeAt(0);
    const rect = range.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();

    setPopover({
      passageNumber,
      text: selectedText,
      x: Math.max(
        16,
        Math.min(
          containerRect.width - 180,
          rect.left - containerRect.left + rect.width / 2 - 70
        )
      ),
      y: Math.max(8, rect.top - containerRect.top + container.scrollTop - 44),
    });
  };

  const applyHighlight = () => {
    if (!popover) return;
    addReadingHighlight(passageNumber, popover.text);
    window.getSelection()?.removeAllRanges();
    setPopover(null);
  };

  const passageFontClass =
    fontSizeScale === "sm"
      ? "text-[15px]"
      : fontSizeScale === "lg"
      ? "text-[19px]"
      : "text-[17px]";

  return (
    <div className="h-[calc(100vh-9rem)] grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-sand-border overflow-hidden">
      {/* Left Pane: 50% Reading Passage in Lora Serif */}
      <section
        ref={passageContainerRef}
        onMouseUp={handleTextMouseUp}
        className="relative h-full overflow-y-auto bg-cream-card px-6 sm:px-8 py-6 select-text"
      >
        {/* Floating Highlight Popover */}
        {popover && popover.passageNumber === passageNumber && (
          <div
            style={{ left: `${popover.x}px`, top: `${popover.y}px` }}
            className="absolute z-30 flex items-center gap-1.5 bg-espresso-bar text-cream-canvas px-2 py-1.5 rounded-xl shadow-lg border border-black/20"
          >
            <button
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                applyHighlight();
              }}
              className="px-2.5 py-1 rounded-lg bg-butter-highlight text-ink-primary font-semibold text-xs flex items-center gap-1.5 hover:bg-butter-primary transition-colors cursor-pointer"
            >
              <Highlighter className="w-3.5 h-3.5" />
              Highlight Text
            </button>
            {currentHighlights.length > 0 && (
              <button
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  clearReadingHighlights(passageNumber);
                  setPopover(null);
                }}
                className="px-2 py-1 rounded-lg bg-cream-canvas/10 text-cream-canvas text-xs hover:bg-cream-canvas/20 cursor-pointer"
              >
                Clear Highlights
              </button>
            )}
          </div>
        )}

        <div className="max-w-2xl mx-auto space-y-5 pb-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sand-border pb-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-butter-soft text-butter-hover text-xs font-bold border border-butter-primary/30">
                  CEFR {activePassage.level}
                </span>
                <span className="text-xs font-medium text-ink-muted">
                  Select any text to highlight key evidence
                </span>
              </div>
              <h2 className="text-xl font-bold text-ink-primary font-serif">
                {activePassage.title}
              </h2>
            </div>

            {currentHighlights.length > 0 && (
              <button
                type="button"
                onClick={() => clearReadingHighlights(passageNumber)}
                className="px-3 py-1.5 rounded-lg bg-cream-canvas border border-sand-border hover:bg-cream-hover text-xs font-semibold text-ink-primary flex items-center gap-1.5 cursor-pointer"
              >
                <Eraser className="w-3.5 h-3.5 text-status-flagged" />
                Clear Highlights ({currentHighlights.length})
              </button>
            )}
          </div>

          <div
            className={cn(
              "font-serif leading-relaxed text-ink-primary space-y-5",
              passageFontClass
            )}
          >
            {activePassage.paragraphs.map((para) => (
              <p key={para.label} className="leading-relaxed">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-butter-soft text-butter-hover font-sans font-bold text-xs mr-2.5 align-baseline">
                  {para.label}
                </span>
                {renderHighlightedParagraph(para.text, currentHighlights)}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Right Pane: 50% Questions List */}
      <section className="h-full overflow-y-auto bg-cream-canvas px-4 sm:px-6 py-6">
        <div className="max-w-2xl mx-auto space-y-4 pb-8">
          <div className="flex items-center justify-between border-b border-sand-border pb-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-ink-muted">
              Passage {activePassage.passageNumber} Questions (
              {activePassage.questions[0]?.id}–
              {
                activePassage.questions[activePassage.questions.length - 1]
                  ?.id
              }
              )
            </h3>
            <span className="text-xs font-medium text-ink-muted">
              10 Multiple-Choice Items
            </span>
          </div>

          {activePassage.questions.map((question) => {
            const key = `READING-${question.id}`;
            return (
              <MCQQuestionCard
                key={question.id}
                question={question}
                selectedOption={mcqAnswers[key]}
                isFlagged={flaggedQuestions.includes(key)}
                fontSizeScale={fontSizeScale}
                onSelect={(opt) => selectAnswer("READING", question.id, opt)}
                onToggleFlag={() => toggleFlag("READING", question.id)}
              />
            );
          })}
        </div>
      </section>
    </div>
  );
}
