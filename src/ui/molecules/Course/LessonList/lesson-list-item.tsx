import { Lessons } from "@models/Lessons";
import { WithProgress } from "@models/Type-Utils";

import {
  Icon,
  ListItem,
  ListItemIcon,
  ListItemSecondaryAction,
  ListItemText,
  SxProps,
  Typography,
} from "@mui/material";
import { LessonTypeIcons } from "@ui/icons/lesson-type-icons";
import { Link } from "react-router-dom";
import { LessonProgress } from "./lesson-progress";
import { useLearnerCourseStore } from "@stores/useLearnerCourseStore";
import { useLearnerStore } from "@stores/useLearnerStore";

type LessonListItemProps = {
  ListItemStyles?: SxProps;
  lesson: Omit<WithProgress<Lessons>, "blocks">;
  disabled?: boolean;
  index: number;
};
const LessonListItem = ({
  ListItemStyles,
  lesson,
  index,
}: LessonListItemProps) => {
  const currentLesson = useLearnerCourseStore((state) => state.currentLesson);
  const isAdmin = useLearnerStore((state) => state.isAdmin());
  const disabled = useLearnerCourseStore((state) =>
    state.lessonIsDisabled(lesson, index)
  );

  return (
    <ListItem
      sx={{
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",

        color:
          !isAdmin && disabled
            ? "#797979"
            : currentLesson?.id === lesson.id
            ? "#b18712"
            : "#000",
        ...ListItemStyles,
      }}
    >
      <ListItemIcon
        sx={{
          mr: { xs: 1, md: 2 },
          minWidth: 0,
          color: "currentcolor",
        }}
      >
        <Icon>{LessonTypeIcons[lesson.type]}</Icon>
      </ListItemIcon>
      <ListItemText
        color="currentcolor"
        sx={{
          fontWeight: 700,
          flex: 1,
          position: "relative",
        }}
        primary={
          !isAdmin && disabled ? (
            <Typography
              fontWeight={500}
              fontSize="1rem"
              lineHeight={"1.2rem"}
              sx={{
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
                overflow: "hidden",
                maxWidth: "80%",
                color: "currentcolor",
                ":hover": {
                  overflow: "auto",
                  maxWidth: "100%",
                  whiteSpace: "normal",
                  color: "#67531a",
                  cursor: "not-allowed",
                },
                textTransform: "uppercase",
                fontWeight: 400,
              }}
            >
              {lesson.title}
            </Typography>
          ) : (
            <Typography
              component={Link}
              to={`/learning/${lesson.course_id}/lessons/${lesson.id}`}
              fontWeight={500}
              fontSize="1rem"
              lineHeight={"1.2rem"}
              sx={{
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
                overflow: "hidden",
                maxWidth: "80%",
                color: "currentcolor",
                ":hover": {
                  overflow: "auto",
                  maxWidth: "100%",
                  whiteSpace: "normal",
                  color: "#b18712",
                },
                textTransform: "uppercase",
                fontWeight: 400,
                borderBottom:
                  currentLesson?.id === lesson.id ? `1px solid #b18712` : "",
              }}
            >
              {lesson.title}
            </Typography>
          )
        }
      />

      <ListItemSecondaryAction
        sx={{
          flex: 1,
          minWidth: "40px",
          maxWidth: "40px",
        }}
      >
        <LessonProgress lessonId={lesson.id} />
      </ListItemSecondaryAction>
    </ListItem>
  );
};

export { LessonListItem };
