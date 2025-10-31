import { Route, Routes } from "react-router-dom";
import { Courses } from "@ui/pages/courses";
import { CreateCoursePage } from "@ui/pages/courses/create";
import { EditCoursePage } from "@ui/pages/courses/edit";

const CoursesRoutes = () => {
  return (
    <Routes>
      <Route index element={<Courses />} />
      <Route path="create" element={<CreateCoursePage />} />
      <Route path="edit/*" element={<EditCoursePage />} />
    </Routes>
  );
};

export { CoursesRoutes };
