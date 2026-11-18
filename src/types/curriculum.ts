export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export type SkillCategory =
  | 'reading'
  | 'listening'
  | 'speaking'
  | 'writing'
  | 'vocabulary'
  | 'grammar';

export type DurationBucket = 'all' | 'short' | 'medium' | 'long';

export interface SmartWord {
  id: string;
  /** Arabic word with full Tashkeel (e.g., "مُسْتَشْفًى") */
  arabicWithTashkeel: string;
  /** Arabic root letters (e.g., "ش - ف - ي") */
  root: string;
  /** Morphological pattern / Wazan (e.g., "مُسْتَفْعَل") */
  pattern: string;
  /** CEFR difficulty band controlling underline color & style */
  level: CEFRLevel;
  /** Bahasa Indonesia primary meaning */
  indonesianMeaning: string;
  /** Brief Indonesian usage / loanword / false-friend note */
  indonesianNote: string;
  /** Concise Arabic synonym or definition */
  arabicDefinition: string;
  /** Contextual Arabic sentence with full Tashkeel */
  exampleAr: string;
  /** Bahasa Indonesia translation of the contextual example */
  exampleId: string;
}

export type ExerciseType =
  | 'multiple-choice'
  | 'fill-blank'
  | 'listening'
  | 'speaking';

export interface Exercise {
  id: string;
  type: ExerciseType;
  promptId: string;
  promptAr: string;
  /** Optional Arabic audio script read via Web Speech API for listening exercises */
  audioScriptAr?: string;
  /** Optional Arabic sentence with ____ blank for fill-blank */
  sentenceWithBlankAr?: string;
  options?: string[];
  correctAnswer: string;
  explanationId: string;
}

export interface LessonBlock {
  id: string;
  type: 'heading' | 'paragraph' | 'bullets' | 'callout';
  /** Arabic content (can include SmartWord tokens) */
  arabic?: string;
  /** Arabic list items for bullets */
  arabicItems?: string[];
  /** Bahasa Indonesia parallel explanation or translation (shown in Bilingual mode) */
  indonesian: string;
  /** Optional Indonesian list items for bullets */
  indonesianItems?: string[];
}

export interface Lesson {
  id: string;
  titleId: string;
  titleAr: string;
  level: CEFRLevel;
  estimatedMinutes: number;
  blocks: LessonBlock[];
  smartWords: SmartWord[];
  exercises: Exercise[];
}

export interface Module {
  id: string;
  titleId: string;
  titleAr: string;
  lessons: Lesson[];
}

export interface MaterialItem {
  id: string;
  titleId: string;
  titleAr: string;
  category: 'pdf-vocab' | 'grammar-table' | 'audio-transcript';
  summaryId: string;
  previewContent: string;
}

export interface Course {
  id: string;
  slug: string;
  titleId: string;
  titleAr: string;
  skill: SkillCategory;
  level: CEFRLevel;
  durationHours: number;
  exerciseCount: number;
  shortDescId: string;
  shortDescAr: string;
  overviewId: string;
  overviewAr: string;
  audienceId: string;
  prerequisitesId: string;
  prerequisitesAr: string;
  featured?: boolean;
  modules: Module[];
  materials: MaterialItem[];
}

export interface LearningPath {
  id: string;
  titleId: string;
  titleAr: string;
  descriptionId: string;
  descriptionAr: string;
  targetLevel: string;
  courseIds: string[];
}

export interface Article {
  id: string;
  titleId: string;
  titleAr: string;
  level: CEFRLevel;
  skill: SkillCategory;
  readMinutes: number;
  summaryId: string;
  paragraphs: Array<{
    arabic: string;
    indonesian: string;
  }>;
  smartWords: SmartWord[];
}

export interface PlacementQuestion {
  id: string;
  levelWeight: CEFRLevel;
  promptId: string;
  promptAr?: string;
  options: string[];
  correctIndex: number;
}

export interface CommunityReply {
  id: string;
  author: string;
  authorLevel: CEFRLevel;
  createdAt: string;
  body: string;
}

export interface CommunityPost {
  id: string;
  category: 'Grammar Q&A' | 'Vocabulary & Roots' | 'Study Tips';
  title: string;
  arabicSnippet?: string;
  author: string;
  authorLevel: CEFRLevel;
  createdAt: string;
  body: string;
  replies: CommunityReply[];
}
