"use client";

import React from "react";
import { CheckCircle2, Clock, FileText, ListChecks } from "lucide-react";
import { useExamStore } from "@/store/useExamStore";
import { MOCK_EXAM_01 } from "@/data/mockExam01";
import { cn, countWords } from "@/lib/utils";

export function WritingSkillView() {
  const {
    activePart,
    writingResponses,
    fontSizeScale,
    setActivePart,
    setWritingText,
  } = useExamStore();

  const taskNumber = (activePart.WRITING === 2 ? 2 : 1) as 1 | 2;
  const activeTask =
    MOCK_EXAM_01.writing.find((t) => t.taskNumber === taskNumber) ??
    MOCK_EXAM_01.writing[0];

  const currentText =
    taskNumber === 1 ? writingResponses.task1 : writingResponses.task2;
  const wordCount = countWords(currentText);
  const goalMet = wordCount >= activeTask.minWords;

  const editorFontClass =
    fontSizeScale === "sm"
      ? "text-sm"
      : fontSizeScale === "lg"
      ? "text-lg"
      : "text-base";

  return (
    <div className="h-[calc(100vh-9rem)] grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-sand-border overflow-hidden">
      {/* Left Pane (45% -> 5 cols on 12-col or custom lg flex): Prompt & Instructions */}
      <section className="lg:col-span-5 h-full overflow-y-auto bg-cream-card p-5 sm:p-6 space-y-5">
        {/* Task Switcher Tabs */}
        <div className="grid grid-cols-2 gap-2 bg-cream-canvas p-1.5 rounded-xl border border-sand-border">
          {MOCK_EXAM_01.writing.map((task) => {
            const isSelected = task.taskNumber === taskNumber;
            const words = countWords(
              task.taskNumber === 1
                ? writingResponses.task1
                : writingResponses.task2
            );
            return (
              <button
                key={task.taskNumber}
                type="button"
                onClick={() => setActivePart("WRITING", task.taskNumber)}
                className={cn(
                  "px-3 py-2.5 rounded-lg text-left transition-colors cursor-pointer",
                  isSelected
                    ? "bg-butter-primary text-espresso-bar shadow-xs"
                    : "hover:bg-cream-hover text-ink-primary"
                )}
              >
                <div className="text-xs font-bold">
                  Task {task.taskNumber} (
                  {task.taskNumber === 1 ? "Letter/Email" : "Essay"})
                </div>
                <div
                  className={cn(
                    "text-[11px] font-mono",
                    isSelected ? "text-espresso-bar/85" : "text-ink-muted"
                  )}
                >
                  {words} / {task.minWords} words min
                </div>
              </button>
            );
          })}
        </div>

        {/* Prompt Details */}
        <div className="bg-cream-canvas border border-sand-border rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sand-border pb-3">
            <h2 className="text-base font-bold text-ink-primary flex items-center gap-2">
              <FileText className="w-4 h-4 text-butter-hover" />
              {activeTask.title}
            </h2>
            <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-butter-soft text-butter-hover">
              <Clock className="w-3.5 h-3.5" />
              {activeTask.recommendedMinutes} mins recommended
            </span>
          </div>

          <p className="text-sm text-ink-primary leading-relaxed font-serif">
            {activeTask.promptContext}
          </p>

          <div className="space-y-2 pt-1">
            <div className="text-xs font-bold uppercase tracking-wider text-ink-muted flex items-center gap-1.5">
              <ListChecks className="w-4 h-4 text-butter-hover" />
              Requirements
            </div>
            <ul className="space-y-2">
              {activeTask.bulletPoints.map((point, idx) => (
                <li
                  key={idx}
                  className="text-sm text-ink-primary flex items-start gap-2.5 leading-snug"
                >
                  <span className="w-5 h-5 rounded-full bg-butter-soft text-butter-hover text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-xl bg-butter-soft/50 border border-butter-primary/30 p-3.5 text-xs text-ink-muted leading-relaxed">
          Spell-check and grammar extensions are disabled in this editor to
          simulate the official VSTEP examination terminal.
        </div>
      </section>

      {/* Right Pane (55% -> 7 cols): Distraction-Free Writing Editor */}
      <section className="lg:col-span-7 h-full flex flex-col bg-cream-canvas">
        <div className="px-6 py-3 border-b border-sand-border bg-cream-card/50 flex items-center justify-between text-xs">
          <span className="font-semibold text-ink-primary">
            Candidate Response — Task {taskNumber}
          </span>
          <span className="text-ink-muted">Auto-saved locally</span>
        </div>

        <div className="flex-1 p-5 sm:p-6 overflow-hidden flex flex-col">
          <textarea
            value={currentText}
            onChange={(e) => setWritingText(taskNumber, e.target.value)}
            placeholder={
              taskNumber === 1
                ? "Begin your email or letter here (e.g., Dear Ms. Dawson,)..."
                : "Begin your academic essay here..."
            }
            spellCheck={false}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            data-gramm="false"
            data-gramm_editor="false"
            data-enable-grammarly="false"
            className={cn(
              "w-full h-full flex-1 resize-none bg-cream-canvas border border-sand-border rounded-2xl p-5 text-ink-primary leading-relaxed focus:outline-none focus:ring-2 focus:ring-butter-primary/40 focus:border-butter-primary font-sans",
              editorFontClass
            )}
          />
        </div>

        {/* Bottom Word Count Status Bar */}
        <div className="px-6 py-3 border-t border-sand-border bg-cream-card flex items-center justify-between text-xs">
          <span className="text-ink-muted">
            Target minimum: <strong>{activeTask.minWords} words</strong>
          </span>
          <div
            className={cn(
              "px-3 py-1 rounded-full font-mono font-bold flex items-center gap-1.5 transition-colors",
              goalMet
                ? "bg-status-answered/15 text-status-answered border border-status-answered/30"
                : "bg-cream-canvas text-ink-primary border border-sand-border"
            )}
          >
            {goalMet && <CheckCircle2 className="w-3.5 h-3.5" />}
            <span>
              Words: {wordCount} / {activeTask.minWords} min
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
