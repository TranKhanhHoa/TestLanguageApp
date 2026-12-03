"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import {
  ExamStage,
  FontSizeScale,
  OptionKey,
  SkillType,
} from "@/types/vstep";
import { generateCandidateId } from "@/lib/utils";
import {
  clearSpeakingBlobsFromDb,
  getAllSpeakingBlobsFromDb,
  saveSpeakingBlobToDb,
} from "@/lib/indexedDbAudio";
import { stopAllAudio } from "@/lib/audioEngine";

export const SKILL_ORDER: SkillType[] = [
  "LISTENING",
  "READING",
  "WRITING",
  "SPEAKING",
];

export const DEFAULT_SKILL_TIMERS: Record<SkillType, number> = {
  LISTENING: 2400, // 40 minutes
  READING: 3600, // 60 minutes
  WRITING: 3600, // 60 minutes
  SPEAKING: 720, // 12 minutes
};

export interface ExamStoreState {
  // Candidate Metadata
  fullName: string;
  candidateId: string;
  dob: string;
  selectedExamId: string;
  headsetVerified: boolean;
  micVerified: boolean;

  // Exam Progression
  stage: ExamStage;
  currentSkill: SkillType;
  completedSkills: SkillType[];
  skillTimers: Record<SkillType, number>;
  lastSavedAt: string | null;

  // Navigation & Preferences
  activePart: Record<SkillType, number>;
  playedListeningParts: number[];
  speakingCompletedParts: number[];
  fontSizeScale: FontSizeScale;

  // Candidate Responses
  mcqAnswers: Record<string, OptionKey>;
  flaggedQuestions: string[];
  readingHighlights: Record<number, string[]>;
  writingResponses: {
    task1: string;
    task2: string;
  };
  speakingAudioUrls: Record<1 | 2 | 3, string | null>;

  // Actions
  setCandidateField: (
    field: "fullName" | "candidateId" | "dob" | "selectedExamId",
    value: string
  ) => void;
  setHardwareVerified: (
    device: "headsetVerified" | "micVerified",
    verified: boolean
  ) => void;
  regenerateCandidateId: () => void;
  startExam: () => void;
  tickTimer: () => void;
  saveManual: () => void;
  selectAnswer: (
    skill: "LISTENING" | "READING",
    questionId: number,
    option: OptionKey
  ) => void;
  toggleFlag: (skill: "LISTENING" | "READING", questionId: number) => void;
  addReadingHighlight: (passageNumber: number, snippet: string) => void;
  clearReadingHighlights: (passageNumber: number) => void;
  setWritingText: (taskNumber: 1 | 2, text: string) => void;
  markListeningPartPlayed: (partNumber: 1 | 2 | 3) => void;
  markSpeakingPartCompleted: (partNumber: 1 | 2 | 3) => void;
  setActivePart: (skill: SkillType, partNumber: number) => void;
  setFontSizeScale: (scale: FontSizeScale) => void;
  saveSpeakingBlob: (partNumber: 1 | 2 | 3, blob: Blob) => Promise<void>;
  hydrateSpeakingAudio: () => Promise<void>;
  advanceToNextSkill: () => void;
  resetExam: () => void;
}

const initialActiveParts: Record<SkillType, number> = {
  LISTENING: 1,
  READING: 1,
  WRITING: 1,
  SPEAKING: 1,
};

export const useExamStore = create<ExamStoreState>()(
  persist(
    (set, get) => ({
      fullName: "Nguyen Minh Anh",
      candidateId: "VSTEP-2026-4812",
      dob: "2003-05-14",
      selectedExamId: "vstep-mock-01",
      headsetVerified: false,
      micVerified: false,

      stage: "CHECK_IN",
      currentSkill: "LISTENING",
      completedSkills: [],
      skillTimers: { ...DEFAULT_SKILL_TIMERS },
      lastSavedAt: null,

      activePart: { ...initialActiveParts },
      playedListeningParts: [],
      speakingCompletedParts: [],
      fontSizeScale: "md",

      mcqAnswers: {},
      flaggedQuestions: [],
      readingHighlights: {},
      writingResponses: {
        task1: "",
        task2: "",
      },
      speakingAudioUrls: {
        1: null,
        2: null,
        3: null,
      },

      setCandidateField: (field, value) =>
        set(() => ({
          [field]: value,
        })),

      setHardwareVerified: (device, verified) =>
        set(() => ({
          [device]: verified,
        })),

      regenerateCandidateId: () =>
        set(() => ({
          candidateId: generateCandidateId(),
        })),

      startExam: () => {
        const { headsetVerified, micVerified } = get();
        if (!headsetVerified || !micVerified) return;
        stopAllAudio();
        set(() => ({
          stage: "IN_EXAM",
          currentSkill: "LISTENING",
          completedSkills: [],
          skillTimers: { ...DEFAULT_SKILL_TIMERS },
          activePart: { ...initialActiveParts },
          lastSavedAt: new Date().toISOString(),
        }));
      },

      tickTimer: () => {
        const state = get();
        if (state.stage !== "IN_EXAM") return;
        const skill = state.currentSkill;
        const remaining = state.skillTimers[skill];

        if (remaining <= 1) {
          // Auto-advance when timer reaches 00:00
          state.advanceToNextSkill();
          return;
        }

        set((prev) => ({
          skillTimers: {
            ...prev.skillTimers,
            [skill]: Math.max(0, prev.skillTimers[skill] - 1),
          },
        }));
      },

      saveManual: () =>
        set(() => ({
          lastSavedAt: new Date().toISOString(),
        })),

      selectAnswer: (skill, questionId, option) => {
        const key = `${skill}-${questionId}`;
        set((prev) => ({
          mcqAnswers: {
            ...prev.mcqAnswers,
            [key]: option,
          },
          lastSavedAt: new Date().toISOString(),
        }));
      },

      toggleFlag: (skill, questionId) => {
        const key = `${skill}-${questionId}`;
        set((prev) => {
          const exists = prev.flaggedQuestions.includes(key);
          return {
            flaggedQuestions: exists
              ? prev.flaggedQuestions.filter((item) => item !== key)
              : [...prev.flaggedQuestions, key],
            lastSavedAt: new Date().toISOString(),
          };
        });
      },

      addReadingHighlight: (passageNumber, snippet) => {
        const cleaned = snippet.trim();
        if (!cleaned || cleaned.length < 2) return;
        set((prev) => {
          const existing = prev.readingHighlights[passageNumber] ?? [];
          if (existing.includes(cleaned)) return prev;
          return {
            readingHighlights: {
              ...prev.readingHighlights,
              [passageNumber]: [...existing, cleaned],
            },
            lastSavedAt: new Date().toISOString(),
          };
        });
      },

      clearReadingHighlights: (passageNumber) =>
        set((prev) => ({
          readingHighlights: {
            ...prev.readingHighlights,
            [passageNumber]: [],
          },
          lastSavedAt: new Date().toISOString(),
        })),

      setWritingText: (taskNumber, text) =>
        set((prev) => ({
          writingResponses: {
            ...prev.writingResponses,
            [taskNumber === 1 ? "task1" : "task2"]: text,
          },
          lastSavedAt: new Date().toISOString(),
        })),

      markListeningPartPlayed: (partNumber) =>
        set((prev) => {
          if (prev.playedListeningParts.includes(partNumber)) return prev;
          return {
            playedListeningParts: [...prev.playedListeningParts, partNumber],
            lastSavedAt: new Date().toISOString(),
          };
        }),

      markSpeakingPartCompleted: (partNumber) =>
        set((prev) => {
          if (prev.speakingCompletedParts.includes(partNumber)) return prev;
          return {
            speakingCompletedParts: [
              ...prev.speakingCompletedParts,
              partNumber,
            ],
            lastSavedAt: new Date().toISOString(),
          };
        }),

      setActivePart: (skill, partNumber) =>
        set((prev) => ({
          activePart: {
            ...prev.activePart,
            [skill]: partNumber,
          },
        })),

      setFontSizeScale: (scale) =>
        set(() => ({
          fontSizeScale: scale,
        })),

      saveSpeakingBlob: async (partNumber, blob) => {
        await saveSpeakingBlobToDb(partNumber, blob);
        const oldUrl = get().speakingAudioUrls[partNumber];
        if (oldUrl && oldUrl.startsWith("blob:")) {
          URL.revokeObjectURL(oldUrl);
        }
        const nextUrl = URL.createObjectURL(blob);
        set((prev) => ({
          speakingAudioUrls: {
            ...prev.speakingAudioUrls,
            [partNumber]: nextUrl,
          },
          lastSavedAt: new Date().toISOString(),
        }));
      },

      hydrateSpeakingAudio: async () => {
        const blobs = await getAllSpeakingBlobsFromDb();
        set((prev) => {
          const nextUrls = { ...prev.speakingAudioUrls };
          ([1, 2, 3] as const).forEach((part) => {
            const blob = blobs[part];
            if (blob && !nextUrls[part]) {
              nextUrls[part] = URL.createObjectURL(blob);
            }
          });
          return { speakingAudioUrls: nextUrls };
        });
      },

      advanceToNextSkill: () => {
        stopAllAudio();
        const state = get();
        const current = state.currentSkill;
        const completed = state.completedSkills.includes(current)
          ? state.completedSkills
          : [...state.completedSkills, current];

        const idx = SKILL_ORDER.indexOf(current);
        if (idx === -1 || idx >= SKILL_ORDER.length - 1) {
          set(() => ({
            completedSkills: completed,
            stage: "RESULTS",
            lastSavedAt: new Date().toISOString(),
          }));
          return;
        }

        const nextSkill = SKILL_ORDER[idx + 1];
        set(() => ({
          completedSkills: completed,
          currentSkill: nextSkill,
          lastSavedAt: new Date().toISOString(),
        }));
      },

      resetExam: () => {
        stopAllAudio();
        const currentUrls = get().speakingAudioUrls;
        ([1, 2, 3] as const).forEach((part) => {
          const url = currentUrls[part];
          if (url && url.startsWith("blob:")) {
            URL.revokeObjectURL(url);
          }
        });
        void clearSpeakingBlobsFromDb();
        set(() => ({
          stage: "CHECK_IN",
          currentSkill: "LISTENING",
          completedSkills: [],
          skillTimers: { ...DEFAULT_SKILL_TIMERS },
          lastSavedAt: null,
          activePart: { ...initialActiveParts },
          playedListeningParts: [],
          speakingCompletedParts: [],
          mcqAnswers: {},
          flaggedQuestions: [],
          readingHighlights: {},
          writingResponses: { task1: "", task2: "" },
          speakingAudioUrls: { 1: null, 2: null, 3: null },
          headsetVerified: false,
          micVerified: false,
          candidateId: generateCandidateId(),
        }));
      },
    }),
    {
      name: "vstep-exam-storage-v1",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        fullName: state.fullName,
        candidateId: state.candidateId,
        dob: state.dob,
        selectedExamId: state.selectedExamId,
        headsetVerified: state.headsetVerified,
        micVerified: state.micVerified,
        stage: state.stage,
        currentSkill: state.currentSkill,
        completedSkills: state.completedSkills,
        skillTimers: state.skillTimers,
        lastSavedAt: state.lastSavedAt,
        activePart: state.activePart,
        playedListeningParts: state.playedListeningParts,
        speakingCompletedParts: state.speakingCompletedParts,
        fontSizeScale: state.fontSizeScale,
        mcqAnswers: state.mcqAnswers,
        flaggedQuestions: state.flaggedQuestions,
        readingHighlights: state.readingHighlights,
        writingResponses: state.writingResponses,
      }),
    }
  )
);
