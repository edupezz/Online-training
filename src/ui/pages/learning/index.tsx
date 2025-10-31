import { useToggle } from "@hooks/useToggle";
import { Menu } from "@mui/icons-material";
import { Box, IconButton } from "@mui/material";
import { useLearnerCourseStore } from "@stores/useLearnerCourseStore";
import { LessonContent } from "@ui/organisms/lesson-content";
import { LearningCourseSidebar } from "@ui/organisms/learning/LearningCourseSidebar";
import { Route, Routes } from "react-router-dom";

const LearningPage = () => {
  const { value: open, toggle } = useToggle(false);

  return (
    <Box
      component={"main"}
      display="flex"
      width={"100vw"}
      height={"100vh"}
      sx={{
        overflow: "hidden",
      }}
    >
      <Box
        position={"fixed"}
        p={4}
        zIndex={"50"}
        right={{ xs: 0, sm: 0, md: "auto" }}
        sx={{
          transition: "all .4s ease-in-out",
          translate: open
            ? { xs: "100% 0 0", sm: "100% 0 0", md: "0 0 0" }
            : "0 0 0",
        }}
      >
        {
          <IconButton
            aria-label="open course menu"
            aria-hidden={open}
            onClick={toggle(true)}
            disableRipple={true}
            sx={{
              color: "#000",
              background: "#F2BE2B",
              ":hover": {
                color: "#F2BE2B",
                background: "#000",

                outline: "none",
              },
            }}
          >
            <Menu sx={{ fontSize: { xs: "2rem", sm: "2rem", md: "2.4rem" } }} />
          </IconButton>
        }
      </Box>
      <LearningCourseSidebar onClose={toggle(false)} open={open} />
      <Routes>
        <Route path=":lessonId" element={<LessonContent />} />
      </Routes>
    </Box>
  );
};

export { LearningPage };
