const COMPANIES = {
  BASE: "companies",
  PATH: "companies/*",
  CREATE: "create",
  DETAILS: ":id",
};
const LEARNING = {
  BASE: "learning",
  PATH: "learning/*",
  PREVIEW: "preview",
};

const COURSES = {
  BASE: "courses",
  PATH: "courses/*",
  CREATE: "create",
  DETAILS: ":id",
};
const TEAM_MEMBERS = {
  BASE: "team-members",
  PATH: "team-members/*",
  CREATE: "create",
  DETAILS: ":id",
};

const ROUTES_PRIVATE = {
  LOGIN: "login",
  DASHBOARD: "dashboard",
  PROFILE: "profile",
  MEDIA_GALLERY: "media-gallery",
  RESOURCES: "resources",
  COMPANIES: COMPANIES,
  COURSES: COURSES,
  TEAM_MEMBERS: TEAM_MEMBERS,
  LEARNING: LEARNING,
};

const ROUTES_PUBLIC = {
  RECOVER_PASSWORD: "recover-password",
  RESET_PASSWORD: "reset-password/:token",
};

export const ROUTES = {
  ...ROUTES_PRIVATE,
  ...ROUTES_PUBLIC,
};
