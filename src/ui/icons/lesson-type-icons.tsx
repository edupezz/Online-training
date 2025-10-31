import { CourseModule } from "@models/Course/CourseSections";
import { QuizIcon, VideoIcon, BookIcon } from "@ui/icons";
import { ReactNode } from "react";
import { Lessons } from "@models/Lessons";

type LessonTypeIconsType = {
  [key in Lessons.LessonTypes]: ReactNode;
};
const LessonTypeIcons: LessonTypeIconsType = {
  article: <BookIcon />,
  quiz: <QuizIcon />,
  video: <VideoIcon />,
};

export { LessonTypeIcons };
