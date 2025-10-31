import { Route, Routes, Navigate } from "react-router-dom";
import { CoursesRoutes } from "./courses";
import { ROUTES } from "@contrains/RoutesPaths";
import { BasePages } from "@ui/templates/BasePages";
import { ComponentLazyLoader } from "@utils/components/ComponentLazyLoader";

const PagesPaths = {
  [ROUTES.PROFILE]: "ui/pages/edit-profile",
  [ROUTES.MEDIA_GALLERY]: "ui/pages/media-gallery",
  [ROUTES.RESOURCES]: "ui/pages/resources-media",
  [ROUTES.TEAM_MEMBERS.PATH]: "routes/private/team-members",
  [ROUTES.COMPANIES.PATH]: "routes/private/companies",
};

const PrivateRoutes = () => {
  return (
    <Routes>
      <Route element={<BasePages />}>
        <Route path={ROUTES.COURSES.PATH} element={<CoursesRoutes />} />
        <Route
          path={ROUTES.PROFILE}
          element={<ComponentLazyLoader path={PagesPaths[ROUTES.PROFILE]} />}
        />
        <Route
          path={ROUTES.MEDIA_GALLERY}
          element={
            <ComponentLazyLoader path={PagesPaths[ROUTES.MEDIA_GALLERY]} />
          }
        />
        <Route
          path={ROUTES.RESOURCES}
          element={<ComponentLazyLoader path={PagesPaths[ROUTES.RESOURCES]} />}
        />

        <Route
          path={ROUTES.COMPANIES.PATH}
          element={
            <ComponentLazyLoader path={PagesPaths[ROUTES.COMPANIES.PATH]} />
          }
        />
        <Route
          path={ROUTES.TEAM_MEMBERS.PATH}
          element={
            <ComponentLazyLoader path={PagesPaths[ROUTES.TEAM_MEMBERS.PATH]} />
          }
        />
        <Route path="*" element={<Navigate to={ROUTES.COURSES.BASE} />} />
      </Route>
    </Routes>
  );
};

export { PrivateRoutes };
