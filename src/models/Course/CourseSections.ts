import { WithProgress } from "@models/Type-Utils";
import { Lessons } from "./../Lessons";
import { ReactNode } from "react";
export namespace CourseModule {
  export type ModuleTypes = "video" | "article" | "quiz";

  export type CourseModuleIcons = Partial<{ [key in ModuleTypes]: ReactNode }>;

  export type Module = {
    id: number;
    course_id: number;
    title: string;
    lessons: Omit<WithProgress<Lessons>, "blocks">[];
    order: number;
  };
}
