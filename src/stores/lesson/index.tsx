import { Lessons } from "@models/Lessons";
import create from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import { BlockSlice } from "./block-slice";
import LessonsService from "@services/API/LessonsService";

export type LessonStore = {
  lesson: null | Omit<Lessons, "blocks">;
  blocks: null | Lessons["blocks"];

  setLesson: (lesson: Lessons) => void;
  update: (
    key: keyof Omit<Lessons, "blocks">,
    content: Omit<Lessons, "blocks">[typeof key]
  ) => void;
  clear: () => void;
  get: () => Omit<Lessons, "blocks"> | null;
  save: () => Promise<void>;
} & BlockSlice;

export const useLessonStore = create(
  subscribeWithSelector<LessonStore>((set, get) => ({
    ...BlockSlice(set, get),
    lesson: null,
    setLesson: (lesson) => {
      set({ lesson, blocks: lesson.blocks });
    },
    update: (key, content) => {
      set({ lesson: { ...get().lesson!, [key]: content } });
    },
    save: async () => {
      const lesson = get().lesson;
      if (lesson) {
        const { id, ...data } = lesson;
        await LessonsService.update(lesson.id, data);
      }
    },
    clear: () => {
      set({ lesson: null, blocks: null });
    },
    get: () => {
      return get().lesson;
    },
  }))
);
