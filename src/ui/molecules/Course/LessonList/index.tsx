import { Lessons } from "@models/Lessons";
import { WithProgress } from "@models/Type-Utils";

import { Box, BoxProps, List, SxProps } from "@mui/material";
import { LessonListItem } from "./lesson-list-item";
import { useLearnerStore } from "@stores/useLearnerStore";

interface LessonListProps extends BoxProps {
  ListItemStyles?: SxProps;
  lessons: Omit<WithProgress<Lessons>, "blocks">[];
}

const LessonList = ({
  id,
  sx,
  ListItemStyles,
  lessons,
  ...rest
}: LessonListProps) => {
  const user = useLearnerStore((state) => state.user);

  return (
    <Box sx={{ bgcolor: "#F1F1F1", ...sx }} borderRadius={2} py={3} {...rest}>
      <List sx={{ py: 0 }}>
        {lessons.map((lesson, index) => (
          <LessonListItem
            lesson={lesson}
            key={lesson.id}
            index={index}
            ListItemStyles={ListItemStyles}
          />
        ))}
      </List>
    </Box>
  );
};

export default LessonList;
