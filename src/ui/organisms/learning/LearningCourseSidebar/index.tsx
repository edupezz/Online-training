import { Box, Divider } from "@mui/material";
import { HiddeChevronIcon } from "@ui/icons/HiddeChevronIcon";
import { CourseSideBarHeader } from "@ui/molecules/Course/learning/CourseSideBarHeader";
import { ModuleList } from "@ui/molecules/Course/ModuleList";
import LessonList from "@ui/molecules/Course/LessonList";
import { ResponsiveDrawer } from "@ui/atoms/ResponiveDrawer";
import { Stack } from "@mui/system";
import { useLearnerCourseStore } from "@stores/useLearnerCourseStore";

interface LearningCourseSidebarProps {
  open: boolean;
  onClose: () => void;
}
const LearningCourseSidebar = ({
  onClose,
  open,
}: LearningCourseSidebarProps) => {
  const course = useLearnerCourseStore((state) => state.course)!;

  if (!course) return null;

  return (
    <ResponsiveDrawer
      onClose={onClose}
      open={open}
      buttonIcon={<HiddeChevronIcon />}
      width={"400px"}
      wrapperStyles={{
        background: "#fff",
        height: "100%",
        filter: "drop-shadow(0px 0px 2px #000)",
      }}
      buttonCloseStyle={{
        ":hover": {
          color: "#F2BE2B",
        },
      }}
    >
      <Stack maxHeight="100vh" spacing={2}>
        <CourseSideBarHeader />
        <Box px={2} bgcolor="#fff" sx={{ overflowY: "scroll" }}>
          <LessonList
            lessons={course.lessons}
            sx={{
              bgcolor: "none",
            }}
            ListItemStyles={{
              px: 0,
            }}
          />
          <Divider />

          <ModuleList
            LessonListStyles={{
              bgcolor: "none",
              pt: 0,
            }}
            ListItemStyles={{
              px: 0,
            }}
          />
        </Box>
      </Stack>
    </ResponsiveDrawer>
  );
};

export { LearningCourseSidebar };

///
