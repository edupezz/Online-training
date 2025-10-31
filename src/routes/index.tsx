import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { PrivateRoutes } from "./private";
import useAuth from "../hooks/useAuth";
import { ROUTES } from "../contrains/RoutesPaths";
import { LearningRoutes } from "./learning";
import { useEffect } from "react";
import { PublicPagesLayout } from "@ui/templates/public-pages";
import LoginPage from "@ui/pages/login";
import { RecoverPassPage } from "@ui/pages/recover";
import { ResetPasswordPage } from "@ui/pages/resetpassword";

const PagesTitles: { [key: string]: string } = {
  courses: "Keirus | Courses ",
  companies: "Keirus | Companies",
  "team-members": "Keirus | Team Members",
  resources: "Keirus | Resources",
  "media-gallery": "Keirus | Media Gallery",
  profile: "Keirus | Profile",
  "recover-password": "Keirus | Recover password",
};

const AppRouter = () => {
  const location = useLocation();
  useEffect(() => {
    const path = location.pathname;
    const [_, base] = path.split("/").filter((value) => value !== "");

    document.title = PagesTitles[base] ?? "Keirus - Admin";
  }, [location]);
  const { user } = useAuth();
  return (
    <Routes>
      <Route element={<PublicPagesLayout />}>
        <Route path={ROUTES.LOGIN} element={<LoginPage />} />
        <Route path={ROUTES.RECOVER_PASSWORD} element={<RecoverPassPage />} />
        <Route path={ROUTES.RESET_PASSWORD} element={<ResetPasswordPage />} />
      </Route>
      <Route path="/admin/*" element={<PrivateRoutes />} />
      <Route path={ROUTES.LEARNING.PATH} element={<LearningRoutes />} />
      <Route path="*" element={<Navigate to={!user ? "/admin" : "/login"} />} />
    </Routes>
  );
};

export default AppRouter;
