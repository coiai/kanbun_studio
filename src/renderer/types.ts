export type QuestionType = 'reading' | 'meaning' | 'grammar' | 'multiple_choice' | 'short_answer';

export interface RubyText {
  text: string;
  ruby: string;
}

export interface KanbunText {
  originalText: string;
  kakikudashi: string;
  modernTranslation: string;
  rubyTexts: RubyText[];
}

export interface Choice {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  type: QuestionType;
  questionText: string;
  choices?: Choice[];
  correctAnswer: string;
  explanation: string;
}

export interface Problem {
  id: string;
  title: string;
  kanbunText: KanbunText;
  questions: Question[];
  showPunctuation: boolean;
  showLineNumbers: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Project {
  id: string;
  name: string;
  problems: Problem[];
  createdAt: string;
  updatedAt: string;
}

export interface AppState {
  currentProject: Project | null;
  currentProblemId: string | null;
  isPreviewMode: boolean;
  showAnswers: boolean;
  autoSaveEnabled: boolean;
  lastSaved: string | null;
}

export interface ValidationError {
  field: string;
  message: string;
}

export interface ExportOptions {
  format: 'pdf' | 'docx' | 'json' | 'text';
  includeAnswers: boolean;
  includePunctuation: boolean;
  includeLineNumbers: boolean;
}
