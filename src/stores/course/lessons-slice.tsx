import { StoreApi } from "zustand";
import LessonsService from "@services/API/LessonsService";
import { ListActions } from "@utils/ListActions";
import { useHandlerError } from "@utils/useHadlerError";
import { Lessons } from "@models/Lessons";
import { CourseStore } from ".";

export type LessonsSlice = {
  lessons: null | Omit<Lessons, "blocks">[];
  moveLesson: (lesson: Omit<Lessons, "blocks">) => Promise<void>;
  _moveLessonsByDirection: (
    index: number,
    direction: "up" | "down",
    parentInfo: {
      id?: number;
    }
  ) => () => void;
  updateLesson: (lesson: Omit<Lessons, "blocks">) => Promise<void>;
  updateLessonModule: (
    lessonId: number,
    moduleId: number | null
  ) => Promise<void>;
  addLesson: (lesson: Partial<Omit<Lessons, "blocks">>) => Promise<void>;
  removeLessonBy: (lesson: Omit<Lessons, "blocks">) => Promise<void>;
  addModuleLessons: (lesson: Omit<Lessons, "blocks">) => void;
  removeModuleLesson: (lesson: Omit<Lessons, "blocks">) => void;
};

export const lessonsSlice = (
  set: StoreApi<CourseStore>["setState"],
  get: StoreApi<CourseStore>["getState"]
) =>
  ({
    lessons: null,
    addLesson: async (lesson) => {
      const { id } = get().course!;

      const lessons =
        (!lesson.module_id
          ? get().lessons
          : get().getModuleLessons(lesson.module_id)) ?? [];
      const order = lessons.length + 1;

      const response = await LessonsService.create({
        title: `Lesson ${order}`,
        type: "article",
        icon: "article",
        order,
        course_id: id,
        ...lesson,
      });
      if (lesson.module_id) {
        get().addModuleLessons(response.data);
        return;
      }
      set({ lessons: [...lessons, response.data] });
    },

    moveLesson: async (lesson) => {
      set({ isSaving: true });
      try {
        await LessonsService.update(lesson.id, lesson);
        await get().refetchModules();
      } catch (error) {
        return error;
      } finally {
        set({ isSaving: false });
      }
    },
    _moveLessonsByDirection: (index, direction, parentInfo) => {
      if (!parentInfo.id)
        return () => {
          set({
            lessons: ListActions.moveByDirection(
              index,
              direction,
              get().lessons!
            ),
          });
        };
      return () => {
        const modules = get().modules!.map((module) => {
          if (module.id !== parentInfo.id) return module;
          //@ts-ignore
          module.lessons = ListActions.moveByDirection(
            index,
            direction,
            module.lessons
          );
          return module;
        });

        return set({ modules: modules });
      };
    },
    removeLessonBy: async (lesson) => {
      try {
        await LessonsService.delete(lesson.id);
      } catch (error) {
        useHandlerError(error);
      }
      if (!lesson.module_id)
        set({
          lessons: ListActions.removeBy("id", lesson.id, get().lessons!),
        });
      else {
        get().removeModuleLesson(lesson);
      }
    },
    addModuleLessons: (lesson) => {
      const modules = get().modules!.map((module) => {
        if (module.id !== lesson.module_id) return module;
        //@ts-ignore
        module.lessons.push(lesson);
        return module;
      });

      return set({ modules: modules });
    },
    removeModuleLesson: (lesson) => {
      const modules = get().modules!.map((module) => {
        if (module.id !== lesson.module_id) return module;
        //@ts-ignore
        module.lessons = ListActions.removeBy("id", lesson.id, module.lessons);
        return module;
      });

      set({ modules: modules });
    },
    updateLessonModule: async (lessonId, moduleId) => {
      await LessonsService.update(lessonId, {
        module_id: moduleId,
        order: null,
      });
      await get().refetchModules();
    },
    updateLesson: async (lesson) => {
      const response = await LessonsService.update(lesson.id, lesson);

      if (lesson.module_id) {
        const modules = get().modules!.map((module) => {
          if (module.id !== lesson.module_id) return module;
          //@ts-ignore
          module.lessons = module.lessons.map((lessonInModule) =>
            lessonInModule.id !== lesson.id ? lessonInModule : response.data
          );
          return module;
        });

        set({ modules: modules });
        return;
      }

      const lessons = get().lessons!.map((lessonInList) =>
        lessonInList.id !== lesson.id ? lessonInList : response.data
      );

      set({ lessons: lessons });
    },
  } as LessonsSlice);
