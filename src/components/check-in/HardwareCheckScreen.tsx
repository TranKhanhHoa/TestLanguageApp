"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Headphones,
  Mic,
  PenTool,
  Play,
  RefreshCw,
  ShieldCheck,
  Square,
  Volume2,
} from "lucide-react";
import { useExamStore } from "@/store/useExamStore";
import { MOCK_EXAM_01 } from "@/data/mockExam01";
import {
  playHeadsetTestAudio,
  setActiveAudioVolume,
  stopAllAudio,
} from "@/lib/audioEngine";
import { cn } from "@/lib/utils";

export function HardwareCheckScreen() {
  const {
    fullName,
    candidateId,
    dob,
    selectedExamId,
    headsetVerified,
    micVerified,
    setCandidateField,
    setHardwareVerified,
    regenerateCandidateId,
    startExam,
  } = useExamStore();

  // Headset test state
  const [volume, setVolume] = useState(0.85);
  const [isPlayingTestAudio, setIsPlayingTestAudio] = useState(false);
  const [testAudioProgress, setTestAudioProgress] = useState(0);
  const [hasTestedAudio, setHasTestedAudio] = useState(false);

  // Microphone test state
  const [micStatus, setMicStatus] = useState<
    "idle" | "recording" | "recorded" | "error"
  >("idle");
  const [micError, setMicError] = useState<string | null>(null);
  const [micCountdown, setMicCountdown] = useState(5);
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string | null>(null);
  const [isPlayingBackMic, setIsPlayingBackMic] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const micAudioContextRef = useRef<AudioContext | null>(null);
  const micIntervalRef = useRef<number | null>(null);
  const playbackAudioRef = useRef<HTMLAudioElement | null>(null);

  const drawIdleBars = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { width, height } = canvas;
    ctx.clearRect(0, 0, width, height);
    const barCount = 16;
    const gap = 6;
    const barWidth = (width - gap * (barCount - 1)) / barCount;

    for (let i = 0; i < barCount; i++) {
      const barHeight = 8;
      const x = i * (barWidth + gap);
      const y = height - barHeight;
      ctx.fillStyle = "#E6DEC8";
      ctx.beginPath();
      ctx.roundRect(x, y, barWidth, barHeight, 4);
      ctx.fill();
    }
  };

  const cleanupMicResources = () => {
    if (animationFrameRef.current !== null) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
    if (micIntervalRef.current !== null) {
      window.clearInterval(micIntervalRef.current);
      micIntervalRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // Ignore stop errors
      }
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    if (micAudioContextRef.current && micAudioContextRef.current.state !== "closed") {
      micAudioContextRef.current.close().catch(() => {});
      micAudioContextRef.current = null;
    }
  };

  useEffect(() => {
    drawIdleBars();
    return () => {
      stopAllAudio();
      cleanupMicResources();
      if (recordedAudioUrl) {
        URL.revokeObjectURL(recordedAudioUrl);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePlayHeadsetTest = () => {
    if (isPlayingTestAudio) {
      stopAllAudio();
      setIsPlayingTestAudio(false);
      setTestAudioProgress(0);
      return;
    }
    setIsPlayingTestAudio(true);
    setHasTestedAudio(true);
    setTestAudioProgress(0);

    playHeadsetTestAudio(
      volume,
      (elapsed, total) => {
        const pct = total > 0 ? Math.min(100, Math.round((elapsed / total) * 100)) : 0;
        setTestAudioProgress(pct);
      },
      () => {
        setIsPlayingTestAudio(false);
        setTestAudioProgress(100);
      }
    );
  };

  const handleStartMicTest = async () => {
    setMicError(null);
    cleanupMicResources();

    if (recordedAudioUrl) {
      URL.revokeObjectURL(recordedAudioUrl);
      setRecordedAudioUrl(null);
    }

    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia
    ) {
      setMicStatus("error");
      setMicError(
        "Your browser does not support microphone capture (MediaDevices API unavailable or insecure context)."
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;

      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      const audioCtx = new AudioCtx();
      micAudioContextRef.current = audioCtx;
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 64;
      analyser.smoothingTimeConstant = 0.78;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);

      const renderBars = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        analyser.getByteFrequencyData(dataArray);
        const { width, height } = canvas;
        ctx.clearRect(0, 0, width, height);

        const barCount = 16;
        const gap = 6;
        const barWidth = (width - gap * (barCount - 1)) / barCount;

        for (let i = 0; i < barCount; i++) {
          const val = dataArray[i % dataArray.length] ?? 0;
          const normalized = Math.max(0.1, val / 255);
          const barHeight = Math.max(8, Math.round(normalized * (height - 6)));
          const x = i * (barWidth + gap);
          const y = height - barHeight;

          ctx.fillStyle = normalized > 0.55 ? "#D99B26" : "#4D7C5B";
          ctx.beginPath();
          ctx.roundRect(x, y, barWidth, barHeight, 4);
          ctx.fill();
        }

        animationFrameRef.current = requestAnimationFrame(renderBars);
      };

      renderBars();

      const chunks: BlobPart[] = [];
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunks.push(event.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(chunks, {
          type: recorder.mimeType || "audio/webm",
        });
        const url = URL.createObjectURL(blob);
        setRecordedAudioUrl(url);
        setMicStatus("recorded");
        cleanupMicResources();
        drawIdleBars();
      };

      recorder.start();
      setMicStatus("recording");
      setMicCountdown(5);

      let secondsLeft = 5;
      micIntervalRef.current = window.setInterval(() => {
        secondsLeft -= 1;
        setMicCountdown(Math.max(0, secondsLeft));
        if (secondsLeft <= 0) {
          if (micIntervalRef.current !== null) {
            window.clearInterval(micIntervalRef.current);
            micIntervalRef.current = null;
          }
          if (recorder.state === "recording") {
            recorder.stop();
          }
        }
      }, 1000);
    } catch (err) {
      cleanupMicResources();
      drawIdleBars();
      setMicStatus("error");
      const message =
        err instanceof DOMException && err.name === "NotAllowedError"
          ? "Microphone permission was denied. Please click the camera/lock icon in your browser address bar, set Microphone to Allow, and retry."
          : err instanceof DOMException && err.name === "NotFoundError"
          ? "No microphone device was detected. Connect a headset or built-in microphone and retry."
          : "Unable to access microphone. Verify browser permissions and ensure no other app is locking the audio device.";
      setMicError(message);
    }
  };

  const handlePlaybackMic = () => {
    if (!recordedAudioUrl) return;
    if (playbackAudioRef.current) {
      playbackAudioRef.current.pause();
      playbackAudioRef.current.currentTime = 0;
    }
    const audio = new Audio(recordedAudioUrl);
    playbackAudioRef.current = audio;
    setIsPlayingBackMic(true);
    audio.onended = () => setIsPlayingBackMic(false);
    audio.onerror = () => setIsPlayingBackMic(false);
    audio.play().catch(() => setIsPlayingBackMic(false));
  };

  const canStartExam =
    headsetVerified && micVerified && fullName.trim().length > 0;

  return (
    <div className="min-h-screen bg-cream-canvas text-ink-primary flex flex-col">
      {/* Top Branding Bar */}
      <header className="bg-espresso-bar text-cream-canvas border-b border-espresso-bar/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-butter-primary text-espresso-bar flex items-center justify-center font-bold text-lg shadow-sm">
              V
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">
                VSTEP Computer-Based Examination Portal
              </h1>
              <p className="text-xs text-cream-card/75">
                Vietnamese Standardized Test of English Proficiency (Levels 3–5: B1–C1)
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs font-medium bg-cream-canvas/10 border border-cream-canvas/15 px-3 py-1.5 rounded-full self-start sm:self-auto">
            <ShieldCheck className="w-4 h-4 text-butter-primary" />
            <span>Step 1 of 2: Candidate Check-In & Hardware Verification</span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Exam Structure Strip */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            {
              icon: Headphones,
              label: "1. Listening",
              detail: "40 mins • 3 Parts",
            },
            {
              icon: BookOpen,
              label: "2. Reading",
              detail: "60 mins • 4 Passages",
            },
            {
              icon: PenTool,
              label: "3. Writing",
              detail: "60 mins • 2 Tasks",
            },
            {
              icon: Mic,
              label: "4. Speaking",
              detail: "12 mins • 3 Parts",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="bg-cream-card border border-sand-border rounded-xl px-4 py-3 flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-lg bg-butter-soft text-butter-hover flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-ink-primary">
                    {item.label}
                  </div>
                  <div className="text-xs text-ink-muted">{item.detail}</div>
                </div>
              </div>
            );
          })}
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Candidate Info */}
          <section className="lg:col-span-5 bg-cream-card border border-sand-border rounded-2xl p-6 shadow-sm space-y-5">
            <div className="flex items-center justify-between border-b border-sand-border pb-3">
              <div>
                <h2 className="text-base font-bold text-ink-primary">
                  Candidate Information
                </h2>
                <p className="text-xs text-ink-muted">
                  Verify your examination registration details
                </p>
              </div>
              <Award className="w-5 h-5 text-butter-primary" />
            </div>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="candidate-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5"
                >
                  Full Name (Họ và tên)
                </label>
                <input
                  id="candidate-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setCandidateField("fullName", e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl bg-cream-canvas border border-sand-border px-3.5 py-2.5 text-sm font-medium text-ink-primary focus:outline-none focus:ring-2 focus:ring-butter-primary/50 focus:border-butter-primary"
                />
              </div>

              <div>
                <label
                  htmlFor="candidate-id"
                  className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5"
                >
                  Candidate ID (Số báo danh)
                </label>
                <div className="flex gap-2">
                  <input
                    id="candidate-id"
                    type="text"
                    value={candidateId}
                    onChange={(e) =>
                      setCandidateField("candidateId", e.target.value)
                    }
                    className="flex-1 rounded-xl bg-cream-canvas border border-sand-border px-3.5 py-2.5 text-sm font-mono font-bold text-ink-primary focus:outline-none focus:ring-2 focus:ring-butter-primary/50"
                  />
                  <button
                    type="button"
                    onClick={regenerateCandidateId}
                    title="Generate new Candidate ID"
                    className="px-3.5 py-2.5 rounded-xl bg-cream-canvas border border-sand-border hover:bg-cream-hover text-ink-primary transition-colors flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
                  >
                    <RefreshCw className="w-4 h-4 text-butter-hover" />
                    <span className="sr-only sm:not-sr-only">New ID</span>
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="candidate-dob"
                  className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5"
                >
                  Date of Birth (Ngày sinh)
                </label>
                <input
                  id="candidate-dob"
                  type="date"
                  value={dob}
                  onChange={(e) => setCandidateField("dob", e.target.value)}
                  className="w-full rounded-xl bg-cream-canvas border border-sand-border px-3.5 py-2.5 text-sm font-medium text-ink-primary focus:outline-none focus:ring-2 focus:ring-butter-primary/50"
                />
              </div>

              <div>
                <label
                  htmlFor="exam-select"
                  className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5"
                >
                  Examination Paper
                </label>
                <select
                  id="exam-select"
                  value={selectedExamId}
                  onChange={(e) =>
                    setCandidateField("selectedExamId", e.target.value)
                  }
                  className="w-full rounded-xl bg-cream-canvas border border-sand-border px-3.5 py-2.5 text-sm font-medium text-ink-primary focus:outline-none focus:ring-2 focus:ring-butter-primary/50"
                >
                  <option value={MOCK_EXAM_01.id}>
                    {MOCK_EXAM_01.title} ({MOCK_EXAM_01.levelRange})
                  </option>
                </select>
              </div>
            </div>

            <div className="rounded-xl bg-butter-soft/60 border border-butter-primary/30 p-3.5 text-xs text-ink-primary space-y-1.5">
              <div className="font-semibold flex items-center gap-1.5 text-butter-hover">
                <Clock className="w-4 h-4" />
                Strict Exam Rules (172 Minutes Total)
              </div>
              <p className="text-ink-muted leading-relaxed">
                Skills proceed sequentially from <strong>Listening</strong> to{" "}
                <strong>Reading</strong>, <strong>Writing</strong>, and{" "}
                <strong>Speaking</strong>. Once a skill is submitted, you cannot
                navigate backward.
              </p>
            </div>
          </section>

          {/* Right Column: Hardware Check */}
          <section className="lg:col-span-7 bg-cream-card border border-sand-border rounded-2xl p-6 shadow-sm space-y-6">
            <div className="border-b border-sand-border pb-3">
              <h2 className="text-base font-bold text-ink-primary">
                Mandatory Audio & Microphone Verification
              </h2>
              <p className="text-xs text-ink-muted">
                Complete both hardware checks below to unlock the examination
              </p>
            </div>

            {/* 1. Headset Audio Check */}
            <div className="bg-cream-canvas border border-sand-border rounded-xl p-5 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-butter-soft text-butter-hover flex items-center justify-center shrink-0">
                    <Headphones className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-ink-primary">
                      1. Headset Playback Test
                    </h3>
                    <p className="text-xs text-ink-muted">
                      Listening tracks play ONLY ONCE during the live exam.
                    </p>
                  </div>
                </div>
                {headsetVerified && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-status-answered bg-status-answered/10 px-2.5 py-1 rounded-full">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Verified
                  </span>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <button
                  type="button"
                  onClick={handlePlayHeadsetTest}
                  className={cn(
                    "px-4 py-2.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0",
                    isPlayingTestAudio
                      ? "bg-espresso-bar text-cream-canvas hover:bg-ink-primary"
                      : "bg-butter-primary text-espresso-bar hover:bg-butter-hover hover:text-cream-canvas"
                  )}
                >
                  {isPlayingTestAudio ? (
                    <>
                      <Square className="w-4 h-4 fill-current" />
                      Stop Test Voice
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-current" />
                      Play Test Audio
                    </>
                  )}
                </button>

                <div className="flex-1 space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-ink-muted">
                    <span className="flex items-center gap-1.5 font-medium">
                      <Volume2 className="w-3.5 h-3.5 text-butter-hover" />
                      Headset Volume
                    </span>
                    <span className="font-mono font-semibold text-ink-primary">
                      {Math.round(volume * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.1}
                    max={1}
                    step={0.05}
                    value={volume}
                    onChange={(e) => {
                      const nextVol = Number(e.target.value);
                      setVolume(nextVol);
                      setActiveAudioVolume(nextVol);
                    }}
                    aria-label="Headset Volume"
                    className="w-full butter-slider"
                  />
                </div>
              </div>

              {(isPlayingTestAudio || hasTestedAudio) && (
                <div className="space-y-1">
                  <div className="h-2 w-full bg-cream-card rounded-full overflow-hidden border border-sand-border">
                    <div
                      className="h-full bg-butter-primary transition-all duration-300"
                      style={{ width: `${testAudioProgress}%` }}
                    />
                  </div>
                  <p className="text-[11px] text-ink-muted">
                    {isPlayingTestAudio
                      ? "Playing natural human voice prompt..."
                      : "Test audio finished."}
                  </p>
                </div>
              )}

              <label className="flex items-center gap-2.5 pt-1 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={headsetVerified}
                  onChange={(e) =>
                    setHardwareVerified("headsetVerified", e.target.checked)
                  }
                  className="w-4 h-4 accent-[#D99B26] rounded cursor-pointer"
                />
                <span className="text-sm font-medium text-ink-primary">
                  I can hear clearly through my headset / speakers.
                </span>
              </label>
            </div>

            {/* 2. Microphone Capture Check */}
            <div className="bg-cream-canvas border border-sand-border rounded-xl p-5 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-butter-soft text-butter-hover flex items-center justify-center shrink-0">
                    <Mic className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-ink-primary">
                      2. Microphone Recording Test (5 Seconds)
                    </h3>
                    <p className="text-xs text-ink-muted">
                      Speak a short greeting aloud while the visualizer responds.
                    </p>
                  </div>
                </div>
                {micVerified && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-status-answered bg-status-answered/10 px-2.5 py-1 rounded-full">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Verified
                  </span>
                )}
              </div>

              {/* 16-bar Canvas Visualizer */}
              <div className="bg-cream-card border border-sand-border rounded-xl p-3 flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-ink-muted">
                    Live Input Spectrum (16-Band Analyser)
                  </span>
                  {micStatus === "recording" ? (
                    <span className="inline-flex items-center gap-1.5 font-mono font-bold text-status-urgent">
                      <span className="w-2 h-2 rounded-full bg-status-urgent animate-ping" />
                      REC 00:0{micCountdown}
                    </span>
                  ) : micStatus === "recorded" ? (
                    <span className="font-semibold text-status-answered">
                      Sample Captured
                    </span>
                  ) : (
                    <span className="text-ink-muted">Standby</span>
                  )}
                </div>
                <canvas
                  ref={canvasRef}
                  width={480}
                  height={64}
                  className="w-full h-16 rounded-lg bg-cream-canvas border border-sand-border/70 p-1"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleStartMicTest}
                  disabled={micStatus === "recording"}
                  className={cn(
                    "px-4 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-colors cursor-pointer",
                    micStatus === "recording"
                      ? "bg-status-urgent text-cream-canvas opacity-90 cursor-wait"
                      : "bg-espresso-bar text-cream-canvas hover:bg-ink-primary"
                  )}
                >
                  <Mic className="w-4 h-4" />
                  {micStatus === "recording"
                    ? `Recording (${micCountdown}s)...`
                    : micStatus === "recorded"
                    ? "Record Again (5s)"
                    : "Record 5s Voice Test"}
                </button>

                {recordedAudioUrl && (
                  <button
                    type="button"
                    onClick={handlePlaybackMic}
                    className="px-4 py-2.5 rounded-xl font-semibold text-sm bg-butter-soft text-ink-primary border border-butter-primary/40 hover:bg-butter-primary hover:text-espresso-bar transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    {isPlayingBackMic ? "Playing Voice..." : "Play Back My Voice"}
                  </button>
                )}
              </div>

              {micError && (
                <div className="rounded-xl bg-status-urgent/10 border border-status-urgent/30 p-3.5 text-xs text-status-urgent space-y-1.5">
                  <div className="font-bold flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    Microphone Access Blocked or Unavailable
                  </div>
                  <p className="leading-relaxed text-ink-primary">{micError}</p>
                  <ul className="list-disc pl-4 text-ink-muted space-y-0.5">
                    <li>
                      Chrome / Edge: Click the site settings icon beside the URL
                      and allow <strong>Microphone</strong>, then click Retry.
                    </li>
                    <li>
                      Ensure your headset microphone is selected as the system
                      default input.
                    </li>
                  </ul>
                </div>
              )}

              <label className="flex items-center gap-2.5 pt-1 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={micVerified}
                  onChange={(e) =>
                    setHardwareVerified("micVerified", e.target.checked)
                  }
                  className="w-4 h-4 accent-[#D99B26] rounded cursor-pointer"
                />
                <span className="text-sm font-medium text-ink-primary">
                  My microphone works and I heard my voice playback clearly.
                </span>
              </label>
            </div>

            {/* Start CTA */}
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-sand-border">
              <div className="text-xs text-ink-muted">
                {canStartExam ? (
                  <span className="text-status-answered font-semibold">
                    All systems verified. Ready to begin Listening (40:00).
                  </span>
                ) : (
                  <span>
                    Complete both checkboxes and enter your name to unlock exam.
                  </span>
                )}
              </div>
              <button
                type="button"
                disabled={!canStartExam}
                onClick={startExam}
                className={cn(
                  "px-7 py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all shadow-sm",
                  canStartExam
                    ? "bg-butter-primary text-espresso-bar hover:bg-butter-hover hover:text-cream-canvas cursor-pointer"
                    : "bg-sand-border text-ink-muted cursor-not-allowed opacity-70"
                )}
              >
                NHẬN ĐỀ / START EXAM
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
