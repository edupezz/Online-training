import { Box, Card, CardContent, CardMedia, Typography } from "@mui/material";
import { Stack } from "@mui/system";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { Dropdown } from "@ui/atoms/Dropdown";
import { Course, CourseResponse } from "@models/Course";
import { useCallback, useMemo } from "react";
import { NumberFormatter } from "@utils/numberFormatter";
import { useNavigate } from "react-router-dom";
import { useToast } from "@hooks/useToast";
import trimString from "@utils/trimString";

interface CardCourseProps {
  course: CourseResponse;
  onArchive?: (course: CourseResponse) => void;
  onDelete?: (course: CourseResponse) => void;
  onChangeStatus?: (course: CourseResponse, newStatus: Course.Status) => void;
}

const CardCourse = ({
  course,
  onArchive,
  onDelete,
  onChangeStatus,
}: CardCourseProps) => {
  const navigate = useNavigate();
  const getStyle = useCallback((status: Course.Status) => {
    if (status === Course.Status.PUBLISHED)
      return {
        color: "#4A40A0",
        bgcolor: "#D4CFFF",
      };

    return {
      color: "#949494",
      bgcolor: "#F2F2F2",
    };
  }, []);

  const getLanguage = useCallback((language: keyof typeof Course.Language) => {
    return Course.Language[language];
  }, []);

  const DropDownAction = useMemo(() => {
    const actions = [
      {
        label: "Edit",
        onClick: () => navigate(`edit/${course.id}`),
      },
      {
        label: "Duplicate",
        onClick: () => {},
      },
    ];

    if (course.counts.learners > 0 && onArchive)
      actions.push({
        label: "Archive",
        onClick: () => onArchive(course),
      });

    if (course.counts.learners === 0 && onDelete)
      actions.push({
        label: "Delete",
        onClick: () => onDelete(course),
      });

    if (onChangeStatus) {
      if (
        course.status === Course.Status.PUBLISHED &&
        course.counts.learners === 0
      )
        actions.push({
          label: "Draft",
          onClick: () => onChangeStatus(course, Course.Status.DRAFT),
        });

      if (course.status === Course.Status.DRAFT)
        actions.push({
          label: "Publish",
          onClick: () => onChangeStatus(course, Course.Status.PUBLISHED),
        });

      if (course.status === Course.Status.ARCHIVED)
        actions.push({
          label: "Publish",
          onClick: () => onChangeStatus(course, Course.Status.PUBLISHED),
        });
    }

    return actions;
  }, [course.status, onArchive, onDelete, onChangeStatus]);

  return (
    <Card sx={{ width: "352px", position: "relative" }}>
      <Box
        position={"absolute"}
        bgcolor={"#FFFFFF"}
        color="#838383"
        borderRadius={1}
        px={1}
        left={8}
        top={8}
      >
        {NumberFormatter.compact(course.counts.learners)} learners
      </Box>
      <Dropdown
        hiddePlaceholderOnOpen={true}
        onlyIcon={true}
        options={DropDownAction}
        sx={{ position: "absolute", top: 8, right: 8 }}
        icon={<MoreVertIcon />}
      />

      <CardMedia
        component="img"
        src={course.banner_url}
        height={220}
        width={352}
        sx={{
          objectFit: "cover",
        }}
      />
      <CardContent sx={{ pl: "40px", py: "40px" }}>
        <Stack spacing={1}>
          <Box
            display={"flex"}
            justifyContent="space-between"
            alignItems="start"
          >
            <Box height={"3.2rem"} width="100%" overflow="hidden">
              <Typography
                fontWeight={600}
                fontSize={"1.1875rem"}
                color="primary"
                maxWidth={"40ch"}
                sx={{
                  display: "-webkit-box",
                  WebkitBoxOrient: "vertical",
                  textOverflow: "ellipsis",
                  wordBreak: "break-word",
                  WebkitLineClamp: 2,
                  overflow: "hidden",
                }}
              >
                {course.title}
              </Typography>
            </Box>
            <Box
              display={"flex"}
              fontWeight={600}
              fontSize={".75rem"}
              alignItems="center"
              px={2}
              py={"2px"}
              borderRadius={"1000px"}
              sx={getStyle(course?.status)}
            >
              {course?.status}
            </Box>
          </Box>
          <Typography fontSize={"1.1875rem"} color="#838383">
            {course.counts.modules} modules
          </Typography>
        </Stack>
        <Typography
          fontWeight={600}
          fontSize={"1.0625rem"}
          color="#404040"
          mt={2}
        >
          {getLanguage(course.language as keyof typeof Course.Language)}
        </Typography>
      </CardContent>
    </Card>
  );
};

export { CardCourse };
