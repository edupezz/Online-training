import { Route, Routes } from "react-router-dom";
import { CoursePreview } from "@ui/pages/courses/preview";
import { LearningPage } from "@ui/pages/learning";
import LearnerPageTemplate from "@ui/templates/LearnerPageTemplate";

const LearningRoutes = () => {
  return (
    <Routes>
      <Route element={<LearnerPageTemplate />}>
        <Route path=":id" element={<CoursePreview />} />
        <Route path=":id/lessons/*" element={<LearningPage />} />
      </Route>
    </Routes>
  );
};

export { LearningRoutes };
