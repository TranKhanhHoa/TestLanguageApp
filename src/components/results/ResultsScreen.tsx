"use client";

import React, { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import {
  Award,
  BookOpen,
  CheckCircle2,
  FileText,
  Headphones,
  Mic,
  PenTool,
  RotateCcw,
  Volume2,
  XCircle,
} from "lucide-react";
import { useExamStore } from "@/store/useExamStore";
import { MOCK_EXAM_01 } from "@/data/mockExam01";
import { cn, countWords, getVstepCefrBand } from "@/lib/utils";
import { SkillType } from "@/types/vstep";

export function ResultsScreen() {
  const {
    fullName,
    candidateId,
    mcqAnswers,
    writingResponses,
    speakingAudioUrls,
    hydrateSpeakingAudio,
    resetExam,
  } = useExamStore();

  const [activeTab, setActiveTab] = useState<SkillType>("LISTENING");
  const [showTranscripts, setShowTranscripts] = useState(false);

  useEffect(() => {
    void hydrateSpeakingAudio();
    try {
      confetti({
        particleCount: 70,
        spread: 65,
        origin: { y: 0.7 },
        colors: ["#D99B26", "#4D7C5B", "#F5E6C4", "#2C2621"],
      });
    } catch {
      // Ignore confetti errors in non-visual environments
    }
  }, [hydrateSpeakingAudio]);

  // Listening Scoring
  const listeningQuestions = MOCK_EXAM_01.listening.flatMap((p) => p.questions);
  const listeningCorrect = listeningQuestions.filter(
    (q) => mcqAnswers[`LISTENING-${q.id}`] === q.correctAnswer
  ).length;
  const listeningScore10 =
    listeningQuestions.length > 0
      ? (listeningCorrect / listeningQuestions.length) * 10
      : 0;
  const listeningBand = getVstepCefrBand(listeningScore10);

  // Reading Scoring
  const readingQuestions = MOCK_EXAM_01.reading.flatMap((p) => p.questions);
  const readingCorrect = readingQuestions.filter(
    (q) => mcqAnswers[`READING-${q.id}`] === q.correctAnswer
  ).length;
  const readingScore10 =
    readingQuestions.length > 0
      ? (readingCorrect / readingQuestions.length) * 10
      : 0;
  const readingBand = getVstepCefrBand(readingScore10);

  // Writing word metrics
  const t1Words = countWords(writingResponses.task1);
  const t2Words = countWords(writingResponses.task2);
  const t1Min = MOCK_EXAM_01.writing[0].minWords;
  const t2Min = MOCK_EXAM_01.writing[1].minWords;

  return (
    <div className="min-h-screen bg-cream-canvas text-ink-primary flex flex-col">
      {/* Top Bar */}
      <header className="bg-espresso-bar text-cream-canvas border-b border-black/25 px-4 sm:px-6 py-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-butter-primary text-espresso-bar flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold">
                VSTEP Examination Score Report & Answer Review
              </h1>
              <p className="text-xs text-cream-card/75">
                Candidate: <strong>{fullName}</strong> • SBD:{" "}
                <span className="font-mono text-butter-soft">
                  {candidateId}
                </span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={resetExam}
            className="px-4 py-2.5 rounded-xl bg-butter-primary hover:bg-butter-hover text-espresso-bar hover:text-cream-canvas text-xs font-bold flex items-center gap-2 transition-colors self-start sm:self-auto cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Retake Mock Exam
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* 4-Skill Score Summary Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Listening Card */}
          <div className="bg-cream-card border border-sand-border rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-ink-muted flex items-center gap-1.5">
                <Headphones className="w-4 h-4 text-butter-hover" />
                Listening
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-butter-soft text-butter-hover text-xs font-bold">
                {listeningBand.shortBand}
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-mono font-bold text-ink-primary">
                {listeningBand.roundedScore.toFixed(1)}
              </span>
              <span className="text-xs text-ink-muted">/ 10.0</span>
            </div>
            <p className="text-xs text-ink-muted">
              {listeningCorrect} / {listeningQuestions.length} correct answers
            </p>
          </div>

          {/* Reading Card */}
          <div className="bg-cream-card border border-sand-border rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-ink-muted flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-butter-hover" />
                Reading
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-butter-soft text-butter-hover text-xs font-bold">
                {readingBand.shortBand}
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-mono font-bold text-ink-primary">
                {readingBand.roundedScore.toFixed(1)}
              </span>
              <span className="text-xs text-ink-muted">/ 10.0</span>
            </div>
            <p className="text-xs text-ink-muted">
              {readingCorrect} / {readingQuestions.length} correct answers
            </p>
          </div>

          {/* Writing Card */}
          <div className="bg-cream-card border border-sand-border rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-ink-muted flex items-center gap-1.5">
                <PenTool className="w-4 h-4 text-butter-hover" />
                Writing
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-cream-canvas border border-sand-border text-ink-muted text-xs font-semibold">
                Self-Review
              </span>
            </div>
            <div className="space-y-1 text-xs font-mono">
              <div className="flex justify-between">
                <span>Task 1 ({t1Min} min):</span>
                <strong
                  className={
                    t1Words >= t1Min ? "text-status-answered" : "text-ink-muted"
                  }
                >
                  {t1Words} words
                </strong>
              </div>
              <div className="flex justify-between">
                <span>Task 2 ({t2Min} min):</span>
                <strong
                  className={
                    t2Words >= t2Min ? "text-status-answered" : "text-ink-muted"
                  }
                >
                  {t2Words} words
                </strong>
              </div>
            </div>
            <p className="text-xs text-ink-muted">
              Compare drafts against C1 model answers below.
            </p>
          </div>

          {/* Speaking Card */}
          <div className="bg-cream-card border border-sand-border rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-ink-muted flex items-center gap-1.5">
                <Mic className="w-4 h-4 text-butter-hover" />
                Speaking
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-cream-canvas border border-sand-border text-ink-muted text-xs font-semibold">
                Recorded
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-mono font-bold text-ink-primary">
                {
                  ([1, 2, 3] as const).filter((p) =>
                    Boolean(speakingAudioUrls[p])
                  ).length
                }
              </span>
              <span className="text-xs text-ink-muted">/ 3 audio tracks</span>
            </div>
            <p className="text-xs text-ink-muted">
              Play back recordings & review C1 sample scripts.
            </p>
          </div>
        </section>

        {/* Detailed Skill Review Tabs */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center gap-2 border-b border-sand-border pb-3">
            {(
              [
                { id: "LISTENING", label: "Listening Review", icon: Headphones },
                { id: "READING", label: "Reading Review", icon: BookOpen },
                { id: "WRITING", label: "Writing Models", icon: PenTool },
                { id: "SPEAKING", label: "Speaking Recordings", icon: Mic },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer",
                    activeTab === tab.id
                      ? "bg-espresso-bar text-cream-canvas"
                      : "bg-cream-card border border-sand-border text-ink-primary hover:bg-cream-hover"
                  )}
                >
                  <Icon className="w-4 h-4 text-butter-primary" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Listening Answer Review */}
          {activeTab === "LISTENING" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold">
                  Listening Answer Key & Transcripts
                </h2>
                <button
                  type="button"
                  onClick={() => setShowTranscripts((prev) => !prev)}
                  className="px-3.5 py-1.5 rounded-lg bg-cream-card border border-sand-border hover:bg-cream-hover text-xs font-semibold cursor-pointer"
                >
                  {showTranscripts
                    ? "Hide Full Transcripts"
                    : "Show Full Transcripts"}
                </button>
              </div>

              {MOCK_EXAM_01.listening.map((part) => (
                <div
                  key={part.partNumber}
                  className="bg-cream-card border border-sand-border rounded-2xl p-5 space-y-4"
                >
                  <h3 className="text-sm font-bold text-butter-hover">
                    {part.title}
                  </h3>

                  {showTranscripts && (
                    <div className="bg-cream-canvas border border-sand-border rounded-xl p-4 text-xs text-ink-primary whitespace-pre-line leading-relaxed font-serif">
                      {part.fullTranscript}
                    </div>
                  )}

                  <div className="space-y-3">
                    {part.questions.map((q) => {
                      const chosen = mcqAnswers[`LISTENING-${q.id}`];
                      const isCorrect = chosen === q.correctAnswer;
                      return (
                        <div
                          key={q.id}
                          className="bg-cream-canvas border border-sand-border rounded-xl p-4 space-y-2"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <p className="text-sm font-semibold">
                              <span className="font-mono mr-2">Q{q.id}.</span>
                              {q.questionText}
                            </p>
                            {isCorrect ? (
                              <span className="inline-flex items-center gap-1 text-xs font-bold text-status-answered shrink-0">
                                <CheckCircle2 className="w-4 h-4" />
                                Correct
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-xs font-bold text-status-urgent shrink-0">
                                <XCircle className="w-4 h-4" />
                                {chosen ? `Your: ${chosen}` : "Unanswered"} (Key:{" "}
                                {q.correctAnswer})
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-ink-muted leading-relaxed">
                            <strong className="text-ink-primary">
                              Answer {q.correctAnswer}:
                            </strong>{" "}
                            {q.options[q.correctAnswer]} — {q.explanation}
                          </p>
                          {q.transcriptQuote && (
                            <p className="text-[11px] italic text-butter-hover bg-butter-soft/50 px-3 py-1.5 rounded-lg">
                              Transcript evidence: &ldquo;{q.transcriptQuote}
                              &rdquo;
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Reading Answer Review */}
          {activeTab === "READING" && (
            <div className="space-y-6">
              {MOCK_EXAM_01.reading.map((passage) => (
                <div
                  key={passage.passageNumber}
                  className="bg-cream-card border border-sand-border rounded-2xl p-5 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-butter-hover">
                      {passage.title}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-butter-soft text-butter-hover text-xs font-bold">
                      {passage.level}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {passage.questions.map((q) => {
                      const chosen = mcqAnswers[`READING-${q.id}`];
                      const isCorrect = chosen === q.correctAnswer;
                      return (
                        <div
                          key={q.id}
                          className="bg-cream-canvas border border-sand-border rounded-xl p-4 space-y-2"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <p className="text-sm font-semibold">
                              <span className="font-mono mr-2">Q{q.id}.</span>
                              {q.questionText}
                            </p>
                            {isCorrect ? (
                              <span className="inline-flex items-center gap-1 text-xs font-bold text-status-answered shrink-0">
                                <CheckCircle2 className="w-4 h-4" />
                                Correct
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-xs font-bold text-status-urgent shrink-0">
                                <XCircle className="w-4 h-4" />
                                {chosen ? `Your: ${chosen}` : "Unanswered"} (Key:{" "}
                                {q.correctAnswer})
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-ink-muted leading-relaxed">
                            <strong className="text-ink-primary">
                              Answer {q.correctAnswer}:
                            </strong>{" "}
                            {q.options[q.correctAnswer]} — {q.explanation}
                          </p>
                          {q.transcriptQuote && (
                            <p className="text-[11px] italic text-butter-hover bg-butter-soft/50 px-3 py-1.5 rounded-lg">
                              Passage evidence: &ldquo;{q.transcriptQuote}
                              &rdquo;
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Writing Model Comparison */}
          {activeTab === "WRITING" && (
            <div className="space-y-6">
              {MOCK_EXAM_01.writing.map((task) => {
                const candidateDraft =
                  task.taskNumber === 1
                    ? writingResponses.task1
                    : writingResponses.task2;
                const words = countWords(candidateDraft);

                return (
                  <div
                    key={task.taskNumber}
                    className="bg-cream-card border border-sand-border rounded-2xl p-6 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sand-border pb-3">
                      <h3 className="text-base font-bold flex items-center gap-2">
                        <FileText className="w-4 h-4 text-butter-hover" />
                        {task.title}
                      </h3>
                      <span
                        className={cn(
                          "px-3 py-1 rounded-full text-xs font-mono font-bold",
                          words >= task.minWords
                            ? "bg-status-answered/15 text-status-answered"
                            : "bg-butter-soft text-butter-hover"
                        )}
                      >
                        Your length: {words} / {task.minWords} min words
                      </span>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                      <div className="bg-cream-canvas border border-sand-border rounded-xl p-4 space-y-2">
                        <div className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                          Your Submission
                        </div>
                        <p className="text-sm whitespace-pre-wrap leading-relaxed text-ink-primary">
                          {candidateDraft.trim() ||
                            "(No response written for this task.)"}
                        </p>
                      </div>

                      <div className="bg-cream-canvas border border-butter-primary/40 rounded-xl p-4 space-y-3">
                        <div className="text-xs font-bold uppercase tracking-wider text-butter-hover">
                          C1 Benchmark Model Answer
                        </div>
                        <p className="text-sm whitespace-pre-wrap leading-relaxed font-serif text-ink-primary">
                          {task.modelAnswer}
                        </p>
                        <div className="rounded-lg bg-butter-soft/60 p-3 text-xs text-ink-primary leading-relaxed">
                          <strong>Examiner Notes:</strong> {task.gradingNotes}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Speaking Recordings & Sample Scripts */}
          {activeTab === "SPEAKING" && (
            <div className="space-y-6">
              {MOCK_EXAM_01.speaking.map((part) => {
                const audioUrl = speakingAudioUrls[part.partNumber];
                return (
                  <div
                    key={part.partNumber}
                    className="bg-cream-card border border-sand-border rounded-2xl p-6 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sand-border pb-3">
                      <h3 className="text-base font-bold text-ink-primary">
                        {part.title}
                      </h3>
                      {audioUrl ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-status-answered bg-status-answered/10 px-3 py-1 rounded-full">
                          <Volume2 className="w-3.5 h-3.5" />
                          Saved Recording Available
                        </span>
                      ) : (
                        <span className="text-xs text-ink-muted">
                          No microphone audio saved
                        </span>
                      )}
                    </div>

                    {audioUrl && (
                      <div className="bg-cream-canvas border border-sand-border rounded-xl p-3">
                        <audio controls src={audioUrl} className="w-full" />
                      </div>
                    )}

                    <div className="bg-cream-canvas border border-butter-primary/40 rounded-xl p-4 space-y-2">
                      <div className="text-xs font-bold uppercase tracking-wider text-butter-hover">
                        C1 Sample Script
                      </div>
                      <p className="text-sm whitespace-pre-line leading-relaxed font-serif text-ink-primary">
                        {part.sampleResponse}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
