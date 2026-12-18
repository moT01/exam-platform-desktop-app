// Mirrors the JSON shapes produced by eapi::exams in exam-platform's curriculum crate
// (databases/curriculum/src/eapi/exams.rs: Task, Media, UserExercise).

export type Media =
  | { type: "text"; text: string }
  | { type: "image"; object_id: string; alt_text: string; credit?: string | null }
  | {
      type: "audio";
      object_id: string;
      alt_text: string;
      credit?: string | null;
      max_plays?: number | null;
    };

export type FillInTheBlankPart = { kind: "text"; text: string } | { kind: "blank" };

export type MissingLettersPart =
  | { kind: "text"; text: string }
  | { kind: "letters"; letter_count: number };

export type MatchingGroup = "a" | "b";

export type MatchingOption = { media: Media; matching_group: MatchingGroup };

export type TextInputTask = {
  prompt?: Media | null;
  label?: string | null;
  placeholder?: string | null;
  min_words?: number | null;
  max_words?: number | null;
};

export type ChoiceTask = {
  prompt: Media;
  options: Media[];
};

export type OrderingTask = {
  prompt: Media;
  options: Media[];
};

export type FillInTheBlankTask = {
  prompt?: Media | null;
  word_bank: string[];
  parts: FillInTheBlankPart[];
};

export type TextHighlightTask = {
  prompt?: Media | null;
  text: string;
};

export type TextAreaTask = {
  prompt: Media;
  label?: string | null;
  placeholder?: string | null;
  min_words: number;
  max_words?: number | null;
};

export type RecordingTask = {
  prompt?: Media | null;
  preparation_time_seconds?: number | null;
  recording_time_limit_seconds: number;
};

export type MissingLettersTask = {
  prompt?: Media | null;
  parts: MissingLettersPart[];
};

export type CategorizeTask = {
  prompt?: Media | null;
  categories: string[];
  options: Media[];
};

export type MatchingColumnsTask = {
  prompt?: Media | null;
  matching_heading_a?: string | null;
  matching_heading_b?: string | null;
  options: MatchingOption[];
};

export type Task =
  | ({ type: "text_input" } & TextInputTask)
  | ({ type: "multiple_choice" } & ChoiceTask)
  | ({ type: "select_all_that_apply" } & ChoiceTask)
  | ({ type: "ordering" } & OrderingTask)
  | ({ type: "fill_in_the_blank" } & FillInTheBlankTask)
  | ({ type: "text_highlight" } & TextHighlightTask)
  | ({ type: "text_area" } & TextAreaTask)
  | ({ type: "recording" } & RecordingTask)
  | ({ type: "missing_letters" } & MissingLettersTask)
  | ({ type: "categorize" } & CategorizeTask)
  | ({ type: "matching_columns" } & MatchingColumnsTask);

export type UserExercise = {
  title: string;
  instructions: string;
  tags: string[];
  stimuli: Media[];
  tasks: Task[];
};

export function taskTypes(tasks: Task[]): string[] {
  return [...new Set(tasks.map((task) => task.type))];
}
