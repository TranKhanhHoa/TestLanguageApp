export type SkillType = 'LISTENING' | 'READING' | 'WRITING' | 'SPEAKING';

export type ExamStage = 'CHECK_IN' | 'IN_EXAM' | 'RESULTS';

export type OptionKey = 'A' | 'B' | 'C' | 'D';

export type FontSizeScale = 'sm' | 'md' | 'lg';

export interface MCQQuestion {
  id: number;
  part: number;
  questionText: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctAnswer: OptionKey;
  explanation: string;
  transcriptQuote?: string;
}

export interface ListeningPart {
  partNumber: 1 | 2 | 3;
  title: string;
  instructions: string;
  durationSec: number;
  audioUrl?: string;
  fullTranscript: string;
  questions: MCQQuestion[];
}

export interface ReadingPassage {
  passageNumber: 1 | 2 | 3 | 4;
  level: 'B1' | 'B2' | 'C1';
  title: string;
  paragraphs: {
    label: string;
    text: string;
  }[];
  questions: MCQQuestion[];
}

export interface WritingTask {
  taskNumber: 1 | 2;
  title: string;
  recommendedMinutes: number;
  minWords: number;
  promptContext: string;
  bulletPoints: string[];
  modelAnswer: string;
  gradingNotes: string;
}

export interface SpeakingPart {
  partNumber: 1 | 2 | 3;
  title: string;
  prepSeconds: number;
  recordSeconds: number;
  instructions: string;
  topics?: {
    topicName: string;
    questions: string[];
  }[];
  situation?: {
    scenario: string;
    options: [string, string, string];
  };
  mindMap?: {
    centralTopic: string;
    branches: [string, string, string];
    followUpQuestions: string[];
  };
  sampleResponse: string;
}

export interface VstepMockExam {
  id: string;
  title: string;
  subtitle: string;
  levelRange: string;
  listening: ListeningPart[];
  reading: ReadingPassage[];
  writing: WritingTask[];
  speaking: SpeakingPart[];
}
