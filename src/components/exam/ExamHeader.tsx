"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Check,
  Clock,
  Lock,
  Save,
  User,
} from "lucide-react";
import { SKILL_ORDER, useExamStore } from "@/store/useExamStore";
import { MOCK_EXAM_01 } from "@/data/mockExam01";
import { cn, formatTimeMMSS } from "@/lib/utils";
import { SkillType } from "@/types/vstep";

const SKILL_LABELS: Record<SkillType, string> = {
  LISTENING: "Listening",
  READING: "Reading",
  WRITING: "Writing",
  SPEAKING: "Speaking",
};

export function ExamHeader() {
  const {
    fullName,
    candidateId,
    currentSkill,
    completedSkills,
    skillTimers,
    lastSavedAt,
    mcqAnswers,
    writingResponses,
    speakingCompletedParts,
    saveManual,
    advanceToNextSkill,
  } = useExamStore();

  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [justSavedToast, setJustSavedToast] = useState(false);

  const remainingSec = skillTimers[currentSkill];
  const isUrgent = remainingSec <= 120; // < 02:00
  const isWarning = remainingSec > 120 && remainingSec <= 300; // < 05:00

  const handleSave = () => {
    saveManual();
    setJustSavedToast(true);
    window.setTimeout(() => setJustSavedToast(false), 1800);
  };

  const formattedSavedTime = lastSavedAt
    ? new Date(lastSavedAt).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
    : "--:--:--";

  const getUnansweredSummary = (): string => {
    if (currentSkill === "LISTENING") {
      const total = MOCK_EXAM_01.listening.reduce(
        (acc, p) => acc + p.questions.length,
        0
      );
      const answered = MOCK_EXAM_01.listening.reduce(
        (acc, p) =>
          acc +
          p.questions.filter((q) => Boolean(mcqAnswers[`LISTENING-${q.id}`]))
            .length,
        0
      );
      const left = total - answered;
      return left > 0
        ? `You have answered ${answered}/${total} Listening questions (${left} unanswered).`
        : `All ${total} Listening questions have been answered.`;
    }
    if (currentSkill === "READING") {
      const total = MOCK_EXAM_01.reading.reduce(
        (acc, p) => acc + p.questions.length,
        0
      );
      const answered = MOCK_EXAM_01.reading.reduce(
        (acc, p) =>
          acc +
          p.questions.filter((q) => Boolean(mcqAnswers[`READING-${q.id}`]))
            .length,
        0
      );
      const left = total - answered;
      return left > 0
        ? `You have answered ${answered}/${total} Reading questions (${left} unanswered).`
        : `All ${total} Reading questions have been answered.`;
    }
    if (currentSkill === "WRITING") {
      const t1 = writingResponses.task1.trim().length > 0;
      const t2 = writingResponses.task2.trim().length > 0;
      return `Task 1: ${t1 ? "Drafted" : "Empty"} • Task 2: ${
        t2 ? "Drafted" : "Empty"
      }.`;
    }
    return `Speaking parts completed: ${speakingCompletedParts.length} / 3.`;
  };

  const nextSkillIndex = SKILL_ORDER.indexOf(currentSkill) + 1;
  const nextSkillLabel =
    nextSkillIndex < SKILL_ORDER.length
      ? SKILL_LABELS[SKILL_ORDER[nextSkillIndex]]
      : "Final Results";

  return (
    <>
      <header className="h-16 bg-espresso-bar text-cream-canvas border-b border-black/25 px-3 sm:px-5 flex items-center justify-between gap-3 shrink-0 z-30">
        {/* Left: Candidate & Skill Progression */}
        <div className="flex items-center gap-4 min-w-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-butter-primary text-espresso-bar flex items-center justify-center shrink-0">
              <User className="w-4 h-4" />
            </div>
            <div className="min-w-0 hidden sm:block">
              <div className="text-xs font-bold truncate max-w-[160px]">
                {fullName || "Candidate"}
              </div>
              <div className="text-[11px] font-mono text-butter-soft">
                SBD: {candidateId}
              </div>
            </div>
          </div>

          <div className="hidden xl:flex items-center gap-1.5 bg-cream-canvas/5 border border-cream-canvas/10 rounded-full px-2 py-1">
            {SKILL_ORDER.map((skill, idx) => {
              const isCompleted = completedSkills.includes(skill);
              const isCurrent = currentSkill === skill;
              return (
                <div
                  key={skill}
                  title={
                    isCompleted
                      ? `${SKILL_LABELS[skill]} completed (locked)`
                      : SKILL_LABELS[skill]
                  }
                  className={cn(
                    "px-2.5 py-0.5 rounded-full text-[11px] font-semibold flex items-center gap-1 transition-colors",
                    isCurrent
                      ? "bg-butter-primary text-espresso-bar"
                      : isCompleted
                      ? "text-status-answered bg-status-answered/15"
                      : "text-cream-card/55"
                  )}
                >
                  {isCompleted && <Lock className="w-3 h-3" />}
                  <span>
                    {idx + 1}. {SKILL_LABELS[skill]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Center: Countdown Pill */}
        <div className="flex items-center gap-2">
          <div
            className={cn(
              "px-4 py-1.5 rounded-full font-mono tabular-nums font-bold text-lg sm:text-xl tracking-wider flex items-center gap-2 border transition-colors shadow-sm",
              isUrgent
                ? "bg-status-urgent text-cream-canvas border-status-urgent animate-pulse"
                : isWarning
                ? "bg-butter-primary text-espresso-bar border-butter-hover"
                : "bg-cream-canvas/10 text-cream-canvas border-cream-canvas/20"
            )}
          >
            <Clock className="w-4 h-4 shrink-0" />
            <span>{formatTimeMMSS(remainingSec)}</span>
          </div>
          <span className="hidden md:inline-block text-xs font-semibold uppercase tracking-wider text-butter-soft">
            {SKILL_LABELS[currentSkill]}
          </span>
        </div>

        {/* Right: Save & Submit Skill */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden lg:flex flex-col items-end text-[11px] leading-tight text-cream-card/75">
            <span>{justSavedToast ? "Saved!" : "Last saved"}</span>
            <span className="font-mono text-butter-soft">
              {formattedSavedTime}
            </span>
          </div>

          <button
            type="button"
            onClick={handleSave}
            className="px-3 py-2 rounded-lg bg-cream-canvas/10 hover:bg-cream-canvas/20 border border-cream-canvas/15 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            {justSavedToast ? (
              <Check className="w-3.5 h-3.5 text-status-answered" />
            ) : (
              <Save className="w-3.5 h-3.5 text-butter-primary" />
            )}
            <span className="hidden sm:inline">LƯU BÀI</span>
          </button>

          <button
            type="button"
            onClick={() => setShowConfirmModal(true)}
            className="px-3.5 py-2 rounded-lg bg-butter-primary hover:bg-butter-hover text-espresso-bar hover:text-cream-canvas text-xs font-bold tracking-wide flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <span>TIẾP TỤC</span>
            <span className="hidden md:inline">/ NỘP KỸ NĂNG</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Custom Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 bg-espresso-bar/65 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-cream-canvas border border-sand-border rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-butter-soft text-butter-hover flex items-center justify-center shrink-0">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-ink-primary">
                  Submit {SKILL_LABELS[currentSkill]} Section?
                </h3>
                <p className="text-xs text-ink-muted mt-1 leading-relaxed">
                  {getUnansweredSummary()}
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-cream-card border border-sand-border p-3.5 text-xs text-ink-primary leading-relaxed">
              <strong className="text-status-flagged">Important:</strong> Once
              you proceed to <strong>{nextSkillLabel}</strong>, you cannot
              return to edit or review {SKILL_LABELS[currentSkill]}.
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="px-4 py-2 rounded-xl border border-sand-border bg-cream-card hover:bg-cream-hover text-xs font-semibold text-ink-primary cursor-pointer"
              >
                Continue Working
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowConfirmModal(false);
                  advanceToNextSkill();
                }}
                className="px-5 py-2 rounded-xl bg-butter-primary hover:bg-butter-hover text-espresso-bar hover:text-cream-canvas text-xs font-bold cursor-pointer"
              >
                Confirm & Proceed
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
