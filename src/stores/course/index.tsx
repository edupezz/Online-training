import create from "zustand";
import { CourseContent } from "@models/Course";
import { subscribeWithSelector } from "zustand/middleware";
import CourseService from "@services/API/CourseService";
import { useHandlerError } from "@utils/useHadlerError";
import { ModulesSlice, modulesSlice } from "./module-slice";
import { lessonsSlice, LessonsSlice } from "./lessons-slice";

export type CourseStore = {
  course: null | Omit<CourseContent, "modules" | "lessons">;
  setCourse: (course: CourseContent) => void;
  update: (
    key: keyof CourseContent,
    content: CourseContent[typeof key]
  ) => void;
  clear: () => void;
  get: () => Omit<CourseContent, "modules" | "lessons"> | null;
  save: () => Promise<void>;
  isSaving: boolean;
  validate: () => void;
} & ModulesSlice &
  LessonsSlice;

export const useCourseStore = create(
  subscribeWithSelector<CourseStore>((set, get) => ({
    ...modulesSlice(set, get),
    ...lessonsSlice(set, get),
    course: null,
    setCourse: ({ modules, lessons, ...course }: CourseContent) => {
      set({ course, modules, lessons });
    },
    update: (key, content) => {
      set({ course: { ...get().course!, [key]: content } });
    },
    get: () => get().course,
    clear: () => set({ course: null, lessons: null, modules: null }),
    isSaving: false,
    validate: () => {
      const course = get().course;
      if (!course) throw Error("Course can`t be null");
      const { title, language } = course;
      if (title === null || title.trim() === "")
        throw Error("Title can`t be null");
      if (language === null || language.trim() === "")
        throw Error("Language can`t be null");
    },
    save: async () => {
      try {
        get().validate();
        const course = get().course;
        const { id, status, title, banner_url, language, content } = course!;
        set({ isSaving: true });
        await CourseService.update(Number(id), {
          status,
          title,
          banner_url,
          language,
          content,
        } as CourseContent);
      } catch (error) {
        useHandlerError(error, { title: "Course Save" });
      } finally {
        set({ isSaving: false });
      }
    },
  }))
);
