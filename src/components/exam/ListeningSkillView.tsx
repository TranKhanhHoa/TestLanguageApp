"use client";

import React, { useEffect, useState } from "react";
import { Headphones, Lock, Volume2 } from "lucide-react";
import { useExamStore } from "@/store/useExamStore";
import { MOCK_EXAM_01 } from "@/data/mockExam01";
import { playTranscriptAudio, stopAllAudio } from "@/lib/audioEngine";
import { cn, formatTimeMMSS } from "@/lib/utils";
import { ListeningPart } from "@/types/vstep";
import { MCQQuestionCard } from "./MCQQuestionCard";

function ListeningPartContent({ part }: { part: ListeningPart }) {
  const {
    playedListeningParts,
    mcqAnswers,
    flaggedQuestions,
    fontSizeScale,
    selectAnswer,
    toggleFlag,
    markListeningPartPlayed,
  } = useExamStore();

  const [initiallyLocked] = useState(() =>
    playedListeningParts.includes(part.partNumber)
  );
  const [isPlaying, setIsPlaying] = useState(() => !initiallyLocked);
  const [elapsedSec, setElapsedSec] = useState(() =>
    initiallyLocked ? part.durationSec : 0
  );
  const [totalSec, setTotalSec] = useState(part.durationSec);

  useEffect(() => {
    if (initiallyLocked) {
      return;
    }

    // Strict One-Time Playback: mark as played immediately on start so refresh cannot replay
    markListeningPartPlayed(part.partNumber);

    const stopFn = playTranscriptAudio({
      text: part.fullTranscript,
      audioUrl: part.audioUrl,
      volume: 0.9,
      rate: 0.96,
      durationHintSec: part.durationSec,
      onProgress: (elapsed, total) => {
        setElapsedSec(elapsed);
        setTotalSec(total);
      },
      onEnded: () => {
        setIsPlaying(false);
      },
    });

    return () => {
      stopFn();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [part.partNumber]);

  const progressPct =
    totalSec > 0 ? Math.min(100, Math.round((elapsedSec / totalSec) * 100)) : 0;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Locked One-Time Audio Player Banner */}
      <section className="bg-cream-card border border-sand-border rounded-2xl p-5 shadow-xs space-y-4 sticky top-0 z-20">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-butter-soft text-butter-hover flex items-center justify-center shrink-0">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-ink-primary">
                {part.title}
              </h2>
              <p className="text-xs text-ink-muted">{part.instructions}</p>
            </div>
          </div>

          <div
            className={cn(
              "px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 shrink-0 self-start sm:self-auto border",
              isPlaying
                ? "bg-butter-soft text-butter-hover border-butter-primary/40"
                : "bg-cream-canvas text-ink-muted border-sand-border"
            )}
          >
            <Lock className="w-3.5 h-3.5" />
            <span>
              {isPlaying ? "One-Time Playback Active" : "Audio Locked (1/1 Used)"}
            </span>
          </div>
        </div>

        {/* Non-Interactive Locked Progress Bar + Equalizer */}
        <div className="bg-cream-canvas border border-sand-border rounded-xl p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2.5 font-semibold text-ink-primary">
              <Volume2 className="w-4 h-4 text-butter-primary shrink-0" />
              {isPlaying ? (
                <span>Playing Part {part.partNumber} Audio...</span>
              ) : initiallyLocked ? (
                <span className="text-ink-muted">
                  Part {part.partNumber} Audio Completed (Playback Disabled)
                </span>
              ) : (
                <span>Part {part.partNumber} Audio Finished</span>
              )}

              {isPlaying && (
                <div
                  className="flex items-end gap-0.5 h-4 ml-1"
                  aria-hidden="true"
                >
                  <span className="w-1 h-4 bg-butter-primary rounded-full origin-bottom animate-eq-1" />
                  <span className="w-1 h-4 bg-butter-primary rounded-full origin-bottom animate-eq-2" />
                  <span className="w-1 h-4 bg-butter-primary rounded-full origin-bottom animate-eq-3" />
                  <span className="w-1 h-4 bg-butter-primary rounded-full origin-bottom animate-eq-4" />
                </div>
              )}
            </div>

            <span className="font-mono font-bold text-ink-primary tabular-nums">
              {formatTimeMMSS(elapsedSec)} / {formatTimeMMSS(totalSec)}
            </span>
          </div>

          {/* Progress track: strictly non-scrubbable */}
          <div
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progressPct}
            className="w-full h-2.5 bg-cream-card rounded-full overflow-hidden border border-sand-border select-none pointer-events-none"
          >
            <div
              className={cn(
                "h-full transition-all duration-500 rounded-full",
                isPlaying ? "bg-butter-primary" : "bg-status-answered"
              )}
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <p className="text-[11px] text-ink-muted">
            Pause, rewind, and seek controls are disabled under official VSTEP
            Listening test regulations.
          </p>
        </div>
      </section>

      {/* Questions for Active Listening Part */}
      <section className="space-y-4 pb-6">
        {part.questions.map((question) => {
          const key = `LISTENING-${question.id}`;
          return (
            <MCQQuestionCard
              key={question.id}
              question={question}
              selectedOption={mcqAnswers[key]}
              isFlagged={flaggedQuestions.includes(key)}
              fontSizeScale={fontSizeScale}
              onSelect={(opt) => selectAnswer("LISTENING", question.id, opt)}
              onToggleFlag={() => toggleFlag("LISTENING", question.id)}
            />
          );
        })}
      </section>
    </div>
  );
}

export function ListeningSkillView() {
  const { activePart } = useExamStore();
  const partNumber = (activePart.LISTENING || 1) as 1 | 2 | 3;
  const activePartData =
    MOCK_EXAM_01.listening.find((p) => p.partNumber === partNumber) ??
    MOCK_EXAM_01.listening[0];

  useEffect(() => {
    return () => {
      stopAllAudio();
    };
  }, []);

  return (
    <div className="h-[calc(100vh-9rem)] overflow-y-auto px-4 sm:px-6 py-6">
      <ListeningPartContent
        key={activePartData.partNumber}
        part={activePartData}
      />
    </div>
  );
}
