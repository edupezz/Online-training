import ModulesService from "@services/API/ModulesService";
import { StoreApi } from "zustand";
import { CourseStore } from ".";
import { CourseModule } from "@models/Course/CourseSections";
import { Lessons } from "@models/Lessons";
import CourseService from "@services/API/CourseService";

export type ModulesSlice = {
  createModule: (module: Partial<CourseModule.Module>) => Promise<void>;
  updateModule: (module: CourseModule.Module) => Promise<void>;
  modules: null | CourseModule.Module[];

  moveModule: (module: CourseModule.Module) => Promise<void>;
  getModuleLessons: (id: number) => Omit<Lessons, "blocks">[] | undefined;
  deleteModule: (id: number) => Promise<void>;
  refetchModules: () => Promise<void>;
};

export const modulesSlice = (
  set: StoreApi<CourseStore>["setState"],
  get: StoreApi<CourseStore>["getState"]
) =>
  ({
    modules: null,
    moverModule: () => {},
    createModule: async (module) => {
      get().validate();
      const course = get().course;
      const modules = get().modules ? [...get().modules!] : [];

      const { id } = course!;
      await ModulesService.create({
        course_id: id,
        order: (modules?.length ?? 0) + 1,
        title: `Module ${(modules?.length ?? 0) + 1}`,
        ...module,
      });
      await get().refetchModules();
    },
    updateModule: async (module) => {
      const response = await ModulesService.patch(module.id, module);
      const modules = get().modules ?? [];
      set({
        modules: modules.map((moduleOnlist) =>
          moduleOnlist.id !== module.id
            ? moduleOnlist
            : { ...moduleOnlist, ...response.data }
        ),
      });
    },
    moveModule: async (module) => {
      set({ isSaving: true });
      try {
        await ModulesService.patch(module.id, { order: module.order });
        get().refetchModules();
      } catch (error) {
        return error;
      } finally {
        set({ isSaving: false });
      }
    },
    refetchModules: async () => {
      const course = get().course!;
      if (!course) return;
      const response = await CourseService.getbyId(Number(course.id));
      set({ modules: response.modules, lessons: response.lessons });
    },
    getModuleLessons: (id) => {
      return get().modules?.find((module) => module.id === id)?.lessons;
    },
    deleteModule: async (id) => {
      await ModulesService.delete(id);
      const modules = get().modules ?? [];
      set({ modules: modules.filter((module) => module.id !== id) });
    },
  } as ModulesSlice);
