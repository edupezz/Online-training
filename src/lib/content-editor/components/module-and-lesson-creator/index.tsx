import List from "@mui/material/List";
import React from "react";
import { ChangeLessonModuleModal } from "../lesson-editor/change-lesson-module-modal";
import { DeleteLessonAndModuleModal } from "../lesson-editor/delete-lesson-or-modal";

const ModulesEditor = React.lazy(() => import("../modules-editor"));
const CourseLessonsEditor = React.lazy(() => import("./course-lessons-editor"));

type ModuleAndLessonsCreatorProps = {};

const ModuleAndLessonsCreator = ({}: ModuleAndLessonsCreatorProps) => {
  return (
    <List>
      <CourseLessonsEditor />
      <ModulesEditor />
      <ChangeLessonModuleModal />
      <DeleteLessonAndModuleModal />
    </List>
  );
};

export { ModuleAndLessonsCreator as default };
