"use client";

import React, { useEffect, useSyncExternalStore } from "react";
import { useExamStore } from "@/store/useExamStore";
import { HardwareCheckScreen } from "@/components/check-in/HardwareCheckScreen";
import { ExamHeader } from "@/components/exam/ExamHeader";
import { ExamFooterPalette } from "@/components/exam/ExamFooterPalette";
import { ListeningSkillView } from "@/components/exam/ListeningSkillView";
import { ReadingSkillView } from "@/components/exam/ReadingSkillView";
import { WritingSkillView } from "@/components/exam/WritingSkillView";
import { SpeakingSkillView } from "@/components/exam/SpeakingSkillView";
import { ResultsScreen } from "@/components/results/ResultsScreen";

const emptySubscribe = () => () => {};

export function VstepExamApp() {
  const { stage, currentSkill, tickTimer, hydrateSpeakingAudio } =
    useExamStore();
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    if (!hydrated) return;
    void hydrateSpeakingAudio();
  }, [hydrated, hydrateSpeakingAudio]);

  useEffect(() => {
    if (!hydrated || stage !== "IN_EXAM") return;
    const timer = window.setInterval(() => {
      tickTimer();
    }, 1000);
    return () => window.clearInterval(timer);
  }, [hydrated, stage, currentSkill, tickTimer]);

  if (!hydrated) {
    return (
      <div className="min-h-screen bg-cream-canvas flex items-center justify-center p-6">
        <div className="bg-cream-card border border-sand-border rounded-2xl px-8 py-6 text-center space-y-2 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-butter-primary text-espresso-bar font-bold text-lg flex items-center justify-center mx-auto">
            V
          </div>
          <p className="text-sm font-semibold text-ink-primary">
            Loading VSTEP Examination Portal...
          </p>
        </div>
      </div>
    );
  }

  if (stage === "CHECK_IN") {
    return <HardwareCheckScreen />;
  }

  if (stage === "RESULTS") {
    return <ResultsScreen />;
  }

  return (
    <div className="h-screen flex flex-col bg-cream-canvas text-ink-primary overflow-hidden">
      <ExamHeader />

      <main className="flex-1 min-h-0 overflow-hidden">
        {currentSkill === "LISTENING" && <ListeningSkillView />}
        {currentSkill === "READING" && <ReadingSkillView />}
        {currentSkill === "WRITING" && <WritingSkillView />}
        {currentSkill === "SPEAKING" && <SpeakingSkillView />}
      </main>

      <ExamFooterPalette />
    </div>
  );
}
