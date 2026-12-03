"use client";

import React from "react";
import { Flag } from "lucide-react";
import { useExamStore } from "@/store/useExamStore";
import { MOCK_EXAM_01 } from "@/data/mockExam01";
import { cn, countWords } from "@/lib/utils";
import { FontSizeScale } from "@/types/vstep";

export function ExamFooterPalette() {
  const {
    currentSkill,
    activePart,
    mcqAnswers,
    flaggedQuestions,
    writingResponses,
    speakingCompletedParts,
    fontSizeScale,
    setActivePart,
    setFontSizeScale,
  } = useExamStore();

  const currentPartNumber = activePart[currentSkill] ?? 1;

  const scrollToQuestion = (partNumber: number, questionId: number) => {
    if (currentPartNumber !== partNumber) {
      setActivePart(currentSkill, partNumber);
    }
    window.setTimeout(() => {
      const target = document.getElementById(`question-${questionId}`);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 60);
  };

  const renderPartTabs = () => {
    if (currentSkill === "LISTENING") {
      return MOCK_EXAM_01.listening.map((part) => (
        <button
          key={part.partNumber}
          type="button"
          onClick={() => setActivePart("LISTENING", part.partNumber)}
          className={cn(
            "px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer",
            currentPartNumber === part.partNumber
              ? "bg-butter-primary text-espresso-bar"
              : "bg-cream-canvas/10 text-cream-canvas/80 hover:bg-cream-canvas/20"
          )}
        >
          Part {part.partNumber}
        </button>
      ));
    }

    if (currentSkill === "READING") {
      return MOCK_EXAM_01.reading.map((passage) => (
        <button
          key={passage.passageNumber}
          type="button"
          onClick={() => setActivePart("READING", passage.passageNumber)}
          className={cn(
            "px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer",
            currentPartNumber === passage.passageNumber
              ? "bg-butter-primary text-espresso-bar"
              : "bg-cream-canvas/10 text-cream-canvas/80 hover:bg-cream-canvas/20"
          )}
        >
          Passage {passage.passageNumber}
        </button>
      ));
    }

    if (currentSkill === "WRITING") {
      return MOCK_EXAM_01.writing.map((task) => (
        <button
          key={task.taskNumber}
          type="button"
          onClick={() => setActivePart("WRITING", task.taskNumber)}
          className={cn(
            "px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer",
            currentPartNumber === task.taskNumber
              ? "bg-butter-primary text-espresso-bar"
              : "bg-cream-canvas/10 text-cream-canvas/80 hover:bg-cream-canvas/20"
          )}
        >
          Task {task.taskNumber}
        </button>
      ));
    }

    return MOCK_EXAM_01.speaking.map((part) => {
      const done = speakingCompletedParts.includes(part.partNumber);
      const isActive = currentPartNumber === part.partNumber;
      return (
        <div
          key={part.partNumber}
          className={cn(
            "px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap",
            isActive
              ? "bg-butter-primary text-espresso-bar"
              : done
              ? "bg-status-answered text-cream-canvas"
              : "bg-cream-canvas/10 text-cream-canvas/60"
          )}
        >
          Part {part.partNumber}
        </div>
      );
    });
  };

  const renderPaletteItems = () => {
    if (currentSkill === "LISTENING" || currentSkill === "READING") {
      const allQuestions =
        currentSkill === "LISTENING"
          ? MOCK_EXAM_01.listening.flatMap((part) =>
              part.questions.map((q) => ({ ...q, partRef: part.partNumber }))
            )
          : MOCK_EXAM_01.reading.flatMap((passage) =>
              passage.questions.map((q) => ({
                ...q,
                partRef: passage.passageNumber,
              }))
            );

      return (
        <div className="flex items-center gap-1.5 overflow-x-auto py-1 px-1">
          {allQuestions.map((q) => {
            const key = `${currentSkill}-${q.id}`;
            const isAnswered = Boolean(mcqAnswers[key]);
            const isFlagged = flaggedQuestions.includes(key);
            const isActivePart = q.partRef === currentPartNumber;

            return (
              <button
                key={q.id}
                type="button"
                onClick={() => scrollToQuestion(q.partRef, q.id)}
                title={`Question ${q.id} (Part ${q.partRef})${
                  isFlagged ? " - Flagged" : isAnswered ? " - Answered" : ""
                }`}
                className={cn(
                  "relative w-8 h-8 rounded-lg font-mono text-xs font-bold shrink-0 flex items-center justify-center transition-all cursor-pointer",
                  isFlagged
                    ? "bg-status-flagged text-cream-canvas"
                    : isAnswered
                    ? "bg-status-answered text-cream-canvas"
                    : "bg-cream-canvas text-ink-primary hover:bg-butter-soft",
                  isActivePart && "ring-2 ring-butter-primary ring-offset-1 ring-offset-espresso-bar"
                )}
              >
                {q.id}
                {isFlagged && (
                  <Flag className="w-2.5 h-2.5 absolute -top-1 -right-1 fill-butter-highlight text-espresso-bar" />
                )}
              </button>
            );
          })}
        </div>
      );
    }

    if (currentSkill === "WRITING") {
      const w1 = countWords(writingResponses.task1);
      const w2 = countWords(writingResponses.task2);
      return (
        <div className="flex items-center gap-3 text-xs">
          <button
            type="button"
            onClick={() => setActivePart("WRITING", 1)}
            className={cn(
              "px-3 py-1.5 rounded-lg font-mono font-semibold cursor-pointer transition-colors",
              w1 >= 120
                ? "bg-status-answered text-cream-canvas"
                : "bg-cream-canvas text-ink-primary"
            )}
          >
            Task 1: {w1}/120 words
          </button>
          <button
            type="button"
            onClick={() => setActivePart("WRITING", 2)}
            className={cn(
              "px-3 py-1.5 rounded-lg font-mono font-semibold cursor-pointer transition-colors",
              w2 >= 250
                ? "bg-status-answered text-cream-canvas"
                : "bg-cream-canvas text-ink-primary"
            )}
          >
            Task 2: {w2}/250 words
          </button>
        </div>
      );
    }

    return (
      <div className="text-xs text-cream-card/80 font-medium">
        Automated Speaking Sequence • Active: Part {currentPartNumber} of 3
      </div>
    );
  };

  return (
    <footer className="h-20 bg-espresso-bar text-cream-canvas border-t border-black/25 px-3 sm:px-5 flex items-center justify-between gap-3 shrink-0 z-30">
      {/* Left: Part Switcher */}
      <div className="flex items-center gap-1.5 shrink-0">{renderPartTabs()}</div>

      {/* Center: Question Number Palette */}
      <div className="flex-1 min-w-0 flex justify-center overflow-hidden">
        {renderPaletteItems()}
      </div>

      {/* Right: Font-Size Toggle */}
      <div className="flex items-center gap-1 bg-cream-canvas/10 border border-cream-canvas/15 rounded-lg p-1 shrink-0">
        {(
          [
            { scale: "sm", label: "A-" },
            { scale: "md", label: "A" },
            { scale: "lg", label: "A+" },
          ] as { scale: FontSizeScale; label: string }[]
        ).map((item) => (
          <button
            key={item.scale}
            type="button"
            onClick={() => setFontSizeScale(item.scale)}
            className={cn(
              "px-2 py-1 rounded text-xs font-bold transition-colors cursor-pointer",
              fontSizeScale === item.scale
                ? "bg-butter-primary text-espresso-bar"
                : "text-cream-canvas/80 hover:bg-cream-canvas/15"
            )}
          >
            {item.label}
          </button>
        ))}
      </div>
    </footer>
  );
}
