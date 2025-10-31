import { WithProgress } from "@models/Type-Utils";
import { Lessons } from "./../Lessons";
import { CourseModule } from "./CourseSections";
import { EditorData } from "@lib/content-editor/@types/blocks";
import { Media } from "@models/Media";
export namespace Course {
  export enum Status {
    PUBLISHED = "published",
    DRAFT = "draft",
    ARCHIVED = "archived",
  }
  export enum StatusId {
    PUBLISHED = 2,
    DRAFT = 1,
    ARCHIVED = 3,
  }
  export enum Language {
    "en-us" = "English (United States)",
    "en-ca" = "English (Canada)",
    es = "Spanish (Spain)",
    fr = "French (Standard)",
    ja = "Japanese",
    "zh-hk" = "Chinese (Hong Kong)",
  }
}

export type CourseGroup = {
  id: number;
  title: string;
};

export interface Course {
  id: number;
  course_group_id: number;
  language: string;
  title: string;
  banner_url?: string;
  banner?: Media.MediaFile;
  content?: { blocks: EditorData["blocks"] };
  status: Course.Status;
  deleted_at?: string;
  create_at?: string;
}

export type CourseResponse = Course & {
  counts: {
    modules: number;
    learners: number;
  };
};

export interface CourseQuery {
  status: Course.Status[];
  title: string;
  language_codes: string[];
  created_at: string;
}

export interface CourseContent extends Omit<CourseResponse, "learners"> {
  lessons: Omit<WithProgress<Lessons>, "blocks">[];
  modules: CourseModule.Module[];
}

export type CourseWithProgress = WithProgress<CourseContent> & {
  modules: CourseModule.Module[];
};
