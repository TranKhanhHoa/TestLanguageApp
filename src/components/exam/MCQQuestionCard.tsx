"use client";

import React from "react";
import { Bookmark } from "lucide-react";
import { FontSizeScale, MCQQuestion, OptionKey } from "@/types/vstep";
import { cn } from "@/lib/utils";

interface MCQQuestionCardProps {
  question: MCQQuestion;
  selectedOption?: OptionKey;
  isFlagged: boolean;
  fontSizeScale: FontSizeScale;
  onSelect: (option: OptionKey) => void;
  onToggleFlag: () => void;
}

const OPTION_KEYS: OptionKey[] = ["A", "B", "C", "D"];

export function MCQQuestionCard({
  question,
  selectedOption,
  isFlagged,
  fontSizeScale,
  onSelect,
  onToggleFlag,
}: MCQQuestionCardProps) {
  const questionTextClass =
    fontSizeScale === "sm"
      ? "text-sm"
      : fontSizeScale === "lg"
      ? "text-lg"
      : "text-base";

  const optionTextClass =
    fontSizeScale === "sm"
      ? "text-xs"
      : fontSizeScale === "lg"
      ? "text-base"
      : "text-sm";

  return (
    <article
      id={`question-${question.id}`}
      className={cn(
        "bg-cream-card border rounded-2xl p-5 transition-colors scroll-mt-6",
        isFlagged
          ? "border-status-flagged/60 ring-1 ring-status-flagged/25"
          : "border-sand-border"
      )}
    >
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-start gap-3">
          <span className="w-7 h-7 rounded-lg bg-espresso-bar text-cream-canvas font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
            {question.id}
          </span>
          <h3
            className={cn(
              "font-semibold text-ink-primary leading-snug",
              questionTextClass
            )}
          >
            {question.questionText}
          </h3>
        </div>

        <button
          type="button"
          onClick={onToggleFlag}
          aria-label={isFlagged ? "Remove flag" : "Flag question for review"}
          title={isFlagged ? "Unflag question" : "Flag for review"}
          className={cn(
            "px-2.5 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer",
            isFlagged
              ? "bg-status-flagged text-cream-canvas border-status-flagged"
              : "bg-cream-canvas border-sand-border text-ink-muted hover:bg-cream-hover hover:text-ink-primary"
          )}
        >
          <Bookmark
            className={cn("w-3.5 h-3.5", isFlagged && "fill-current")}
          />
          <span className="hidden sm:inline">
            {isFlagged ? "Flagged" : "Flag"}
          </span>
        </button>
      </div>

      <div className="space-y-2.5">
        {OPTION_KEYS.map((key) => {
          const isSelected = selectedOption === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => onSelect(key)}
              className={cn(
                "w-full text-left px-4 py-3 rounded-xl border transition-all flex items-start gap-3 cursor-pointer",
                isSelected
                  ? "bg-butter-soft border-butter-primary text-ink-primary shadow-xs"
                  : "bg-cream-canvas border-sand-border text-ink-primary hover:bg-cream-hover"
              )}
            >
              <span
                className={cn(
                  "w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 border transition-colors",
                  isSelected
                    ? "bg-butter-primary border-butter-hover text-espresso-bar"
                    : "bg-cream-card border-sand-border text-ink-muted"
                )}
              >
                {key}
              </span>
              <span className={cn("leading-relaxed", optionTextClass)}>
                {question.options[key]}
              </span>
            </button>
          );
        })}
      </div>
    </article>
  );
}
