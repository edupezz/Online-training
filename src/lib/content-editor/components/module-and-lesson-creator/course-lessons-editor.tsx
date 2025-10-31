import { useCourseStore } from "@stores/course";
import LessonsEditor from "../lesson-editor";

const CourseLessonsEditor = () => {
  const lessons = useCourseStore((state) => state.lessons);
  return <LessonsEditor lessons={lessons!} />;
};

export { CourseLessonsEditor as default };
