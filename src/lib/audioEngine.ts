"use client";

/**
 * Human-Voice Audio Engine & Web Audio Transition Synthesizer for VSTEP.
 * Plays studio-quality multi-speaker human MP3 tracks (/public/audio/*) with
 * automatic SpeechSynthesis fallback and AudioContext 880Hz exam beeps.
 */

let sharedAudioCtx: AudioContext | null = null;
let activeTimerId: number | null = null;
let activeHtmlAudio: HTMLAudioElement | null = null;
let activeSessionToken = 0;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx || sharedAudioCtx.state === "closed") {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === "suspended") {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

/**
 * Plays a crisp 880Hz sine-wave transition beep via Web Audio API.
 */
export function playTransitionBeep(
  frequency = 880,
  durationMs = 420,
  volume = 0.35
): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, now);

    gainNode.gain.setValueAtTime(0.0001, now);
    gainNode.gain.exponentialRampToValueAtTime(
      Math.max(0.01, Math.min(1, volume)),
      now + 0.025
    );
    gainNode.gain.exponentialRampToValueAtTime(
      0.0001,
      now + durationMs / 1000
    );

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.start(now);
    oscillator.stop(now + durationMs / 1000 + 0.02);
  } catch {
    // Ignore audio context autoplay errors if user has not interacted yet
  }
}

/**
 * Updates volume on any currently playing HTML5 audio track in real time.
 */
export function setActiveAudioVolume(volume: number): void {
  if (activeHtmlAudio) {
    activeHtmlAudio.volume = Math.max(0, Math.min(1, volume));
  }
}

function pickEnglishVoice(preferFemale = false): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return null;
  }
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const english = voices.filter((v) => v.lang.startsWith("en"));
  if (!english.length) return null;

  const natural = english.filter(
    (v) =>
      v.name.includes("Natural") ||
      v.name.includes("Google") ||
      v.name.includes("Sonia") ||
      v.name.includes("Aria") ||
      v.name.includes("Jenny") ||
      v.name.includes("Ryan") ||
      v.name.includes("Guy")
  );
  const pool = natural.length ? natural : english;

  if (preferFemale) {
    return (
      pool.find((v) =>
        /female|woman|sonia|aria|jenny|libby|samantha|victoria|karen/i.test(
          v.name
        )
      ) ?? pool[0]
    );
  }
  return pool[0];
}

function splitTranscriptIntoUtterances(
  text: string
): { text: string; preferFemale: boolean }[] {
  const lines = text
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean);

  const chunks: { text: string; preferFemale: boolean }[] = [];

  for (const line of lines) {
    let preferFemale = false;
    let cleanLine = line;
    if (/^(Woman|Guest):/i.test(line)) {
      preferFemale = true;
      cleanLine = line.replace(/^(Woman|Guest):\s*/i, "");
    } else if (/^(Man|Host):/i.test(line)) {
      preferFemale = false;
      cleanLine = line.replace(/^(Man|Host):\s*/i, "");
    }

    const sentences = cleanLine.match(/[^.!?]+[.!?]+(?:\s|$)|[^.!?]+$/g) ?? [
      cleanLine,
    ];
    let buffer = "";
    for (const s of sentences) {
      const t = s.trim();
      if (!t) continue;
      if ((buffer + " " + t).length <= 180) {
        buffer = buffer ? `${buffer} ${t}` : t;
      } else {
        if (buffer) chunks.push({ text: buffer, preferFemale });
        buffer = t;
      }
    }
    if (buffer) chunks.push({ text: buffer, preferFemale });
  }

  return chunks;
}

export function stopAllAudio(): void {
  activeSessionToken += 1;
  if (activeTimerId !== null && typeof window !== "undefined") {
    window.clearInterval(activeTimerId);
    activeTimerId = null;
  }
  if (activeHtmlAudio) {
    try {
      activeHtmlAudio.pause();
      activeHtmlAudio.src = "";
    } catch {
      // Ignore cleanup errors
    }
    activeHtmlAudio = null;
  }
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore synthesis cancel errors
    }
  }
}

export interface SpeechPlaybackOptions {
  text: string;
  audioUrl?: string;
  volume?: number;
  rate?: number;
  durationHintSec?: number;
  playChime?: boolean;
  onProgress?: (elapsedSec: number, totalSec: number) => void;
  onEnded?: () => void;
}

/**
 * Plays the human-voiced headset verification prompt on the Check-in screen.
 */
export function playHeadsetTestAudio(
  volume: number,
  onProgress?: (elapsedSec: number, totalSec: number) => void,
  onEnded?: () => void
): () => void {
  const samplePrompt =
    "Welcome to the VSTEP Computer-Based English Proficiency Examination. Please adjust your headset volume until my voice is clear and comfortable.";
  return playTranscriptAudio({
    text: samplePrompt,
    audioUrl: "/audio/headset-test.mp3",
    volume,
    rate: 0.96,
    durationHintSec: 10,
    playChime: false,
    onProgress,
    onEnded,
  });
}

function playSpeechFallback(
  token: number,
  options: SpeechPlaybackOptions
): void {
  const {
    text,
    volume = 0.85,
    rate = 0.96,
    durationHintSec,
    onProgress,
    onEnded,
  } = options;

  const chunks = splitTranscriptIntoUtterances(text);
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
  const estimatedDuration =
    durationHintSec ?? Math.max(4, Math.ceil((wordCount / 145) * 60));

  let elapsed = 0;
  let speechFinished = chunks.length === 0;
  let completed = false;

  const finish = () => {
    if (completed || token !== activeSessionToken) return;
    completed = true;
    if (activeTimerId !== null && typeof window !== "undefined") {
      window.clearInterval(activeTimerId);
      activeTimerId = null;
    }
    onProgress?.(estimatedDuration, estimatedDuration);
    onEnded?.();
  };

  activeTimerId = window.setInterval(() => {
    if (token !== activeSessionToken) {
      if (activeTimerId !== null) {
        window.clearInterval(activeTimerId);
        activeTimerId = null;
      }
      return;
    }
    elapsed += 1;
    onProgress?.(Math.min(elapsed, estimatedDuration), estimatedDuration);
    if (elapsed >= estimatedDuration && speechFinished) {
      finish();
    }
  }, 1000);

  if (!("speechSynthesis" in window) || chunks.length === 0) {
    speechFinished = true;
    return;
  }

  const speakChunkAt = (index: number) => {
    if (token !== activeSessionToken) return;
    if (index >= chunks.length) {
      speechFinished = true;
      if (elapsed >= Math.max(2, estimatedDuration - 2)) {
        finish();
      } else {
        window.setTimeout(() => {
          if (token === activeSessionToken) finish();
        }, 1000);
      }
      return;
    }

    try {
      const chunk = chunks[index];
      const utterance = new SpeechSynthesisUtterance(chunk.text);
      const voice = pickEnglishVoice(chunk.preferFemale);
      if (voice) utterance.voice = voice;
      utterance.lang = voice?.lang || "en-GB";
      utterance.volume = Math.max(0, Math.min(1, volume));
      utterance.rate = rate;
      utterance.pitch = chunk.preferFemale ? 1.05 : 0.98;

      utterance.onend = () => {
        if (token === activeSessionToken) speakChunkAt(index + 1);
      };
      utterance.onerror = () => {
        if (token === activeSessionToken) speechFinished = true;
      };
      window.speechSynthesis.speak(utterance);
    } catch {
      speechFinished = true;
    }
  };

  speakChunkAt(0);
}

/**
 * Plays a pre-recorded natural multi-speaker human MP3 track if provided,
 * falling back seamlessly to SpeechSynthesis if HTML5 playback fails.
 */
export function playTranscriptAudio(
  options: SpeechPlaybackOptions
): () => void {
  stopAllAudio();
  const token = activeSessionToken;
  const {
    audioUrl,
    volume = 0.85,
    durationHintSec = 10,
    playChime = true,
    onProgress,
    onEnded,
  } = options;

  if (typeof window === "undefined") {
    return () => {};
  }

  onProgress?.(0, durationHintSec);

  if (!audioUrl) {
    if (playChime) {
      playTransitionBeep(660, 180, Math.min(0.25, volume * 0.3));
    }
    window.setTimeout(() => {
      if (token === activeSessionToken) {
        playSpeechFallback(token, options);
      }
    }, 220);
    return () => {
      if (token === activeSessionToken) stopAllAudio();
    };
  }

  const audio = new Audio(audioUrl);
  audio.volume = Math.max(0, Math.min(1, volume));
  audio.preload = "auto";
  activeHtmlAudio = audio;

  let fallbackTriggered = false;
  const triggerFallback = () => {
    if (fallbackTriggered || token !== activeSessionToken) return;
    fallbackTriggered = true;
    activeHtmlAudio = null;
    playSpeechFallback(token, options);
  };

  audio.addEventListener("loadedmetadata", () => {
    if (token !== activeSessionToken) return;
    const total =
      Number.isFinite(audio.duration) && audio.duration > 0
        ? Math.round(audio.duration)
        : durationHintSec;
    onProgress?.(0, total);
  });

  audio.addEventListener("timeupdate", () => {
    if (token !== activeSessionToken) return;
    const total =
      Number.isFinite(audio.duration) && audio.duration > 0
        ? Math.round(audio.duration)
        : durationHintSec;
    const current = Math.min(total, Math.floor(audio.currentTime));
    onProgress?.(current, total);
  });

  audio.addEventListener("ended", () => {
    if (token !== activeSessionToken) return;
    const total =
      Number.isFinite(audio.duration) && audio.duration > 0
        ? Math.round(audio.duration)
        : durationHintSec;
    activeHtmlAudio = null;
    onProgress?.(total, total);
    onEnded?.();
  });

  audio.addEventListener("error", () => {
    triggerFallback();
  });

  const startPlayback = () => {
    if (token !== activeSessionToken) return;
    audio.play().catch(() => {
      triggerFallback();
    });
  };

  if (playChime) {
    playTransitionBeep(660, 180, Math.min(0.22, volume * 0.28));
    window.setTimeout(startPlayback, 260);
  } else {
    startPlayback();
  }

  return () => {
    if (token === activeSessionToken) {
      stopAllAudio();
    }
  };
}
