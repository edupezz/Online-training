import { ReactNode } from "react";
import { ContentSections } from "./Course/ContentSections";

export namespace Lessons {
  export type LessonTypes = "video" | "article" | "quiz";

  export type LessonTypeIcons = Partial<{ [key in LessonTypes]: ReactNode }>;
}
export type Lessons = {
  id: number;
  title: string;
  course_id: number;
  module_id?: number | null;
  type: Lessons.LessonTypes;
  icon?: Lessons.LessonTypes;
  order: number | null;
  blocks: ContentSections;
  progress?: number;
};
