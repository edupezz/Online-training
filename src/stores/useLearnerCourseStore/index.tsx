import { CourseContent } from "@models/Course";
import { Lessons } from "@models/Lessons";
import { WithProgress } from "@models/Type-Utils";
import create from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

export type LearnerCourseStore = {
  updateLessonProgress: (lessonId: number, progress: number) => void;
  course: CourseContent | null;
  currentLesson: null | Lessons;
  lessons: Map<number, Lessons>;
  totalProgress: number;
  courseProgress: number;
  setCourse: (course: CourseContent) => void;
  clear: () => void;
  getLessonsCount: () => { done: number; todo: number };
  setCurrentLesson: (lesson: Lessons) => void;
  lessonIsDisabled: (
    lessson: Omit<WithProgress<Lessons>, "blocks">,
    lessonIndex: number
  ) => boolean;
  lessonIsDone: (lessonId: number) => boolean;
  getPreviosLesson: (
    lesson: Omit<WithProgress<Lessons>, "blocks">,
    lessonIndex: number
  ) => Omit<WithProgress<Lessons>, "blocks"> | null;
  getNextLesson: (
    lesson: Omit<WithProgress<Lessons>, "blocks">
  ) => Omit<WithProgress<Lessons>, "blocks"> | null;
};

function getLessonDone(lessons: Omit<Lessons, "blocks">[]) {
  return lessons.reduce(
    (count, lesson) => {
      if (lesson?.progress === 100) {
        count.done += 1;
        return count;
      }
      count.todo += 1;
      return count;
    },
    { done: 0, todo: 0 }
  );
}

export const useLearnerCourseStore = create(
  subscribeWithSelector<LearnerCourseStore>((set, get) => ({
    course: null,
    totalProgress: 0,
    courseProgress: 0,
    lessons: new Map(),
    currentLesson: null,

    setCourse: (course: CourseContent) => {
      const lessons = new Map();
      let totalProgress = 0;
      course.lessons.forEach((lesson) => {
        totalProgress += lesson.progress;
        lessons.set(lesson.id, lesson);
      });
      course.modules.forEach((module) =>
        module.lessons.forEach((lesson) => {
          totalProgress += lesson.progress;
          lessons.set(lesson.id, lesson);
        })
      );
      set({
        course,
        lessons,
        totalProgress,
        courseProgress: Math.ceil(totalProgress / lessons.size),
      });
    },
    clear: () => {
      set({ course: null, currentLesson: null }, true);
    },
    setCurrentLesson: (currentLesson) => {
      set({ currentLesson });
    },
    updateLessonProgress: (lessonId: number, progress: number) => {
      const lessons = get().lessons;
      let totalProgress = get().totalProgress;

      if (lessons.has(lessonId)) {
        const lesson = lessons.get(lessonId);
        totalProgress -= lesson?.progress!;

        const newLessons = new Map(lessons);
        totalProgress += progress;
        newLessons.set(lessonId, { ...lesson!, progress });

        set({
          lessons: newLessons,
          totalProgress,
          courseProgress: Math.ceil(totalProgress / newLessons.size),
        });
      }
    },
    getLessonsCount: () => {
      const course = get().course;
      if (!course) return { done: 0, todo: 0 };
      const lessonCount = getLessonDone(course.lessons);
      const count = course.modules.reduce((totalCount, module) => {
        if (!module?.lessons) return totalCount;
        const moduleCount = getLessonDone(module.lessons);
        return {
          todo: totalCount.todo + moduleCount.todo,
          done: totalCount.done + moduleCount.done,
        };
      }, lessonCount);

      return count;
    },
    getPreviosLesson: (lesson, lessonIndex) => {
      const course = get().course;
      let previosLessonId = -1;
      if (!course || (lessonIndex === 0 && !lesson.module_id)) return null;

      if (!lesson.module_id) {
        return course.lessons[lessonIndex - 1];
      }

      const moduleIndex = course.modules.findIndex(
        (module) => module.id === lesson.module_id
      );

      if (lessonIndex === 0) {
        if (moduleIndex === 0) {
          return course.lessons[course.lessons.length - 1];
        }
        const previosModule = course.modules[moduleIndex - 1];
        return previosModule.lessons[previosModule.lessons.length - 1];
      }

      const module = course.modules[moduleIndex];
      return module.lessons[lessonIndex - 1];
    },
    getNextLesson: (lesson) => {
      const course = get().course;
      const lessonOnList = get().lessons.get(lesson.id);

      if (!lessonOnList?.order || !course) return null;

      const lessonIndex = lessonOnList?.order - 1;

      if (!lesson.module_id) {
        const nextLesson = course.lessons[lessonIndex + 1];
        if (nextLesson) return nextLesson;
        return course.modules[0]?.lessons[0];
      }

      const moduleIndex = course.modules.findIndex(
        (module) => module.id === lesson.module_id
      );

      if (lessonIndex + 1 >= course.modules[moduleIndex].lessons.length) {
        return course.modules[moduleIndex + 1]?.lessons[0] ?? null;
      }

      const module = course.modules[moduleIndex];
      return module.lessons[lessonIndex + 1];
    },
    lessonIsDone(lessonId: number) {
      const lesson = get().lessons.get(lessonId);
      if (!lesson) return false;
      return lesson.progress! < 100;
    },
    lessonIsDisabled: (lesson, lessonIndex) => {
      const previosLesson = get().getPreviosLesson(lesson, lessonIndex);
      if (!previosLesson) return false;
      return get().lessonIsDone(previosLesson.id);
    },
  }))
);
