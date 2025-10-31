import { Navigate, Route, Routes } from "react-router-dom";
import { useLayoutContext } from "@hooks/useLayoutContext";
import { EditLessonsPage } from "@ui/pages/lessons/edit";
import { CourseEdit } from "./course-edit";
import { EditorLayout } from "@ui/templates/EditorLayout";

const EditCoursePage = () => {
  const { toogleLayoutVisibilite } = useLayoutContext();

  return (
    <Routes>
      <Route element={<EditorLayout />}>
        <Route path=":id" element={<CourseEdit />} />
        <Route path=":id/lesson/:lessonId" element={<EditLessonsPage />} />
        <Route path="*" element={<Navigate to={"/"} />} />
      </Route>
    </Routes>
  );
};

export { EditCoursePage };
