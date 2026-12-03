"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Mic,
  Radio,
  Sparkles,
} from "lucide-react";
import { useExamStore } from "@/store/useExamStore";
import { MOCK_EXAM_01 } from "@/data/mockExam01";
import { playTransitionBeep } from "@/lib/audioEngine";
import { formatTimeMMSS } from "@/lib/utils";
import { SpeakingPart } from "@/types/vstep";

type SpeakingPhase = "PREP" | "BEEP" | "RECORDING" | "SAVING" | "COMPLETE";

function SpeakingPartSession({ part }: { part: SpeakingPart }) {
  const {
    speakingCompletedParts,
    setActivePart,
    saveSpeakingBlob,
    markSpeakingPartCompleted,
    advanceToNextSkill,
  } = useExamStore();

  const [initiallyComplete] = useState(
    () =>
      speakingCompletedParts.includes(part.partNumber) &&
      part.partNumber === 3
  );

  const [phase, setPhase] = useState<SpeakingPhase>(() => {
    if (initiallyComplete) return "COMPLETE";
    return part.prepSeconds > 0 ? "PREP" : "BEEP";
  });
  const [phaseSecondsLeft, setPhaseSecondsLeft] = useState<number>(() =>
    initiallyComplete ? 0 : part.prepSeconds
  );
  const [micWarning, setMicWarning] = useState<string | null>(null);
  const [audioLevel, setAudioLevel] = useState<number>(0);

  const mediaStreamRef = useRef<MediaStream | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<BlobPart[]>([]);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);
  const mountedRef = useRef(true);

  const stopLiveCapture = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      mediaStreamRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setAudioLevel(0);
  };

  const beginRecordingStream = async () => {
    setMicWarning(null);
    audioChunksRef.current = [];

    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia
    ) {
      setMicWarning(
        "Microphone capture unavailable; timer continues in simulated mode."
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!mountedRef.current) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      mediaStreamRef.current = stream;

      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        audioCtxRef.current = ctx;
        const src = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 32;
        src.connect(analyser);
        const data = new Uint8Array(analyser.frequencyBinCount);
        const updateMeter = () => {
          if (!mountedRef.current) return;
          analyser.getByteFrequencyData(data);
          const avg =
            data.reduce((sum, v) => sum + v, 0) / Math.max(1, data.length);
          setAudioLevel(Math.min(100, Math.round((avg / 180) * 100)));
          rafRef.current = requestAnimationFrame(updateMeter);
        };
        updateMeter();
      }

      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) {
          audioChunksRef.current.push(ev.data);
        }
      };
      recorder.start();
    } catch {
      setMicWarning(
        "Microphone access denied or unavailable; speaking timer continues automatically."
      );
    }
  };

  const finishRecordingAndAdvance = async (currentPartNum: 1 | 2 | 3) => {
    setPhase("SAVING");

    const recorder = mediaRecorderRef.current;
    let recordedBlob: Blob | null = null;

    if (recorder && recorder.state !== "inactive") {
      recordedBlob = await new Promise<Blob | null>((resolve) => {
        const timer = window.setTimeout(() => resolve(null), 1500);
        recorder.onstop = () => {
          window.clearTimeout(timer);
          if (audioChunksRef.current.length > 0) {
            resolve(
              new Blob(audioChunksRef.current, {
                type: recorder.mimeType || "audio/webm",
              })
            );
          } else {
            resolve(null);
          }
        };
        try {
          recorder.stop();
        } catch {
          window.clearTimeout(timer);
          resolve(null);
        }
      });
    }

    stopLiveCapture();

    if (recordedBlob) {
      await saveSpeakingBlob(currentPartNum, recordedBlob);
    }
    markSpeakingPartCompleted(currentPartNum);

    if (!mountedRef.current) return;

    if (currentPartNum < 3) {
      setActivePart("SPEAKING", (currentPartNum + 1) as 2 | 3);
    } else {
      setPhase("COMPLETE");
      window.setTimeout(() => {
        if (mountedRef.current) {
          advanceToNextSkill();
        }
      }, 1800);
    }
  };

  useEffect(() => {
    mountedRef.current = true;
    let cancelled = false;
    let intervalId: number | null = null;
    let timeoutId: number | null = null;

    if (initiallyComplete) {
      return () => {
        mountedRef.current = false;
      };
    }

    const startRecordingPhase = () => {
      if (cancelled) return;
      setPhase("RECORDING");
      setPhaseSecondsLeft(part.recordSeconds);
      void beginRecordingStream();

      let secs = part.recordSeconds;
      intervalId = window.setInterval(() => {
        if (cancelled) return;
        secs -= 1;
        setPhaseSecondsLeft(Math.max(0, secs));
        if (secs <= 0) {
          if (intervalId !== null) window.clearInterval(intervalId);
          void finishRecordingAndAdvance(part.partNumber);
        }
      }, 1000);
    };

    const triggerBeepThenRecord = () => {
      if (cancelled) return;
      setPhase("BEEP");
      setPhaseSecondsLeft(0);
      playTransitionBeep(880, 450, 0.38);
      timeoutId = window.setTimeout(() => {
        startRecordingPhase();
      }, 650);
    };

    if (part.prepSeconds <= 0) {
      playTransitionBeep(880, 450, 0.38);
      timeoutId = window.setTimeout(() => {
        startRecordingPhase();
      }, 650);
    } else {
      let prepLeft = part.prepSeconds;
      intervalId = window.setInterval(() => {
        if (cancelled) return;
        prepLeft -= 1;
        setPhaseSecondsLeft(Math.max(0, prepLeft));
        if (prepLeft <= 0) {
          if (intervalId !== null) window.clearInterval(intervalId);
          triggerBeepThenRecord();
        }
      }, 1000);
    }

    return () => {
      mountedRef.current = false;
      cancelled = true;
      if (intervalId !== null) window.clearInterval(intervalId);
      if (timeoutId !== null) window.clearTimeout(timeoutId);
      if (
        mediaRecorderRef.current &&
        mediaRecorderRef.current.state !== "inactive"
      ) {
        try {
          mediaRecorderRef.current.stop();
        } catch {
          // ignore
        }
      }
      stopLiveCapture();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [part.partNumber]);

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-8">
      {/* Automated State Machine Status Banner */}
      <section className="bg-cream-card border border-sand-border rounded-2xl p-5 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-butter-hover">
              Automated Speaking Assessment • Zero-Touch Sequence
            </div>
            <h2 className="text-lg font-bold text-ink-primary mt-0.5">
              {part.title}
            </h2>
            <p className="text-xs text-ink-muted mt-1">{part.instructions}</p>
          </div>

          {/* Phase Badge & Phase Countdown */}
          <div className="flex items-center gap-3 shrink-0">
            {phase === "PREP" && (
              <div className="px-4 py-2.5 rounded-xl bg-butter-soft border border-butter-primary/50 text-ink-primary flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-butter-hover" />
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-butter-hover">
                    Preparation
                  </div>
                  <div className="font-mono font-bold text-lg leading-none">
                    {formatTimeMMSS(phaseSecondsLeft)}
                  </div>
                </div>
              </div>
            )}

            {phase === "BEEP" && (
              <div className="px-4 py-2.5 rounded-xl bg-butter-primary text-espresso-bar font-bold text-sm flex items-center gap-2 animate-pulse">
                <Radio className="w-4 h-4" />
                <span>880Hz Tone — Get Ready!</span>
              </div>
            )}

            {phase === "RECORDING" && (
              <div className="px-4 py-2.5 rounded-xl bg-status-urgent/10 border border-status-urgent/40 text-status-urgent flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-status-urgent animate-ping" />
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider">
                    Recording Active
                  </div>
                  <div className="font-mono font-bold text-lg leading-none">
                    {formatTimeMMSS(phaseSecondsLeft)}
                  </div>
                </div>
              </div>
            )}

            {phase === "SAVING" && (
              <div className="px-4 py-2.5 rounded-xl bg-cream-canvas border border-sand-border text-xs font-semibold text-ink-primary">
                Saving recording...
              </div>
            )}

            {phase === "COMPLETE" && (
              <div className="px-4 py-2.5 rounded-xl bg-status-answered text-cream-canvas text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                All Speaking Parts Complete!
              </div>
            )}
          </div>
        </div>

        {/* Live Microphone Input Meter during RECORDING */}
        {phase === "RECORDING" && (
          <div className="bg-cream-canvas border border-sand-border rounded-xl px-4 py-2.5 flex items-center gap-3">
            <Mic className="w-4 h-4 text-status-urgent shrink-0" />
            <div className="flex-1 h-2 bg-cream-card rounded-full overflow-hidden border border-sand-border">
              <div
                className="h-full bg-status-answered transition-all duration-100"
                style={{ width: `${Math.max(6, audioLevel)}%` }}
              />
            </div>
            <span className="text-[11px] font-mono text-ink-muted">
              MIC LIVE
            </span>
          </div>
        )}

        {micWarning && (
          <div className="rounded-xl bg-butter-soft/70 border border-butter-primary/40 px-4 py-2.5 text-xs text-ink-primary flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-butter-hover shrink-0" />
            <span>{micWarning}</span>
          </div>
        )}
      </section>

      {/* Part 1 Content: 2 Topics x 3 Questions */}
      {part.partNumber === 1 && part.topics && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {part.topics.map((topic) => (
            <div
              key={topic.topicName}
              className="bg-cream-card border border-sand-border rounded-2xl p-5 space-y-3"
            >
              <h3 className="text-sm font-bold text-butter-hover border-b border-sand-border pb-2">
                {topic.topicName}
              </h3>
              <ul className="space-y-3">
                {topic.questions.map((q, idx) => (
                  <li
                    key={idx}
                    className="bg-cream-canvas border border-sand-border rounded-xl p-3.5 text-sm text-ink-primary flex items-start gap-2.5"
                  >
                    <span className="w-5 h-5 rounded-full bg-butter-soft text-butter-hover text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{q}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      )}

      {/* Part 2 Content: Situation + 3 Option Cards */}
      {part.partNumber === 2 && part.situation && (
        <section className="bg-cream-card border border-sand-border rounded-2xl p-6 space-y-5">
          <div className="bg-cream-canvas border border-sand-border rounded-xl p-4 space-y-1.5">
            <div className="text-xs font-bold uppercase tracking-wider text-butter-hover">
              Situation Scenario
            </div>
            <p className="text-base font-serif text-ink-primary leading-relaxed">
              {part.situation.scenario}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {part.situation.options.map((option, idx) => (
              <div
                key={option}
                className="bg-cream-canvas border border-sand-border rounded-xl p-4 flex flex-col gap-2"
              >
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-butter-soft text-butter-hover font-bold text-xs">
                  Option {idx + 1}
                </span>
                <p className="text-sm font-semibold text-ink-primary leading-snug">
                  {option}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Part 3 Content: Visual SVG Mind Map Diagram + Follow-up Questions */}
      {part.partNumber === 3 && part.mindMap && (
        <section className="space-y-5">
          <div className="bg-cream-card border border-sand-border rounded-2xl p-6">
            <div className="text-xs font-bold uppercase tracking-wider text-butter-hover mb-4 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              Topic Development Mind Map
            </div>

            <div className="relative bg-cream-canvas border border-sand-border rounded-2xl p-6 overflow-hidden">
              <svg
                viewBox="0 0 800 320"
                className="w-full h-auto max-h-[340px] hidden sm:block"
                role="img"
                aria-label={`Mind map for ${part.mindMap.centralTopic}`}
              >
                <line
                  x1="400"
                  y1="160"
                  x2="155"
                  y2="65"
                  stroke="#D99B26"
                  strokeWidth="2.5"
                  strokeDasharray="5 4"
                />
                <line
                  x1="400"
                  y1="160"
                  x2="645"
                  y2="65"
                  stroke="#D99B26"
                  strokeWidth="2.5"
                  strokeDasharray="5 4"
                />
                <line
                  x1="400"
                  y1="160"
                  x2="155"
                  y2="255"
                  stroke="#D99B26"
                  strokeWidth="2.5"
                  strokeDasharray="5 4"
                />
                <line
                  x1="400"
                  y1="160"
                  x2="645"
                  y2="255"
                  stroke="#4D7C5B"
                  strokeWidth="2.5"
                  strokeDasharray="5 4"
                />

                <rect
                  x="30"
                  y="28"
                  width="240"
                  height="68"
                  rx="14"
                  fill="#F7F3E8"
                  stroke="#E6DEC8"
                  strokeWidth="2"
                />
                <text
                  x="150"
                  y="67"
                  textAnchor="middle"
                  fill="#2B2520"
                  fontSize="15"
                  fontWeight="700"
                >
                  {part.mindMap.branches[0]}
                </text>

                <rect
                  x="530"
                  y="28"
                  width="240"
                  height="68"
                  rx="14"
                  fill="#F7F3E8"
                  stroke="#E6DEC8"
                  strokeWidth="2"
                />
                <text
                  x="650"
                  y="67"
                  textAnchor="middle"
                  fill="#2B2520"
                  fontSize="15"
                  fontWeight="700"
                >
                  {part.mindMap.branches[1]}
                </text>

                <rect
                  x="30"
                  y="220"
                  width="240"
                  height="68"
                  rx="14"
                  fill="#F7F3E8"
                  stroke="#E6DEC8"
                  strokeWidth="2"
                />
                <text
                  x="150"
                  y="259"
                  textAnchor="middle"
                  fill="#2B2520"
                  fontSize="15"
                  fontWeight="700"
                >
                  {part.mindMap.branches[2]}
                </text>

                <rect
                  x="530"
                  y="220"
                  width="240"
                  height="68"
                  rx="14"
                  fill="#F5E6C4"
                  stroke="#D99B26"
                  strokeWidth="2"
                />
                <text
                  x="650"
                  y="259"
                  textAnchor="middle"
                  fill="#2B2520"
                  fontSize="15"
                  fontWeight="700"
                >
                  [ Your Own Idea ]
                </text>

                <rect
                  x="255"
                  y="112"
                  width="290"
                  height="96"
                  rx="18"
                  fill="#2C2621"
                  stroke="#D99B26"
                  strokeWidth="3"
                />
                <text
                  x="400"
                  y="153"
                  textAnchor="middle"
                  fill="#FDFBF7"
                  fontSize="15"
                  fontWeight="700"
                >
                  {part.mindMap.centralTopic.slice(0, 28)}
                </text>
                {part.mindMap.centralTopic.length > 28 && (
                  <text
                    x="400"
                    y="177"
                    textAnchor="middle"
                    fill="#F5E6C4"
                    fontSize="14"
                    fontWeight="600"
                  >
                    {part.mindMap.centralTopic.slice(28).trim()}
                  </text>
                )}
              </svg>

              <div className="sm:hidden space-y-3">
                <div className="bg-espresso-bar text-cream-canvas rounded-xl p-4 text-center font-bold text-sm border-2 border-butter-primary">
                  {part.mindMap.centralTopic}
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {part.mindMap.branches.map((branch) => (
                    <div
                      key={branch}
                      className="bg-cream-card border border-sand-border rounded-xl p-3 text-center text-sm font-semibold"
                    >
                      {branch}
                    </div>
                  ))}
                  <div className="bg-butter-soft border border-butter-primary rounded-xl p-3 text-center text-sm font-semibold">
                    [ Your Own Idea ]
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-cream-card border border-sand-border rounded-2xl p-5 space-y-3">
            <h3 className="text-sm font-bold text-ink-primary">
              Follow-Up Discussion Questions
            </h3>
            <ul className="space-y-2.5">
              {part.mindMap.followUpQuestions.map((fq, idx) => (
                <li
                  key={idx}
                  className="bg-cream-canvas border border-sand-border rounded-xl p-3.5 text-sm text-ink-primary flex items-start gap-2.5"
                >
                  <span className="w-5 h-5 rounded-full bg-butter-soft text-butter-hover text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{fq}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </div>
  );
}

export function SpeakingSkillView() {
  const { activePart } = useExamStore();
  const partNumber = (activePart.SPEAKING || 1) as 1 | 2 | 3;
  const activePartData =
    MOCK_EXAM_01.speaking.find((p) => p.partNumber === partNumber) ??
    MOCK_EXAM_01.speaking[0];

  return (
    <div className="h-[calc(100vh-9rem)] overflow-y-auto px-4 sm:px-6 py-6">
      <SpeakingPartSession
        key={activePartData.partNumber}
        part={activePartData}
      />
    </div>
  );
}
