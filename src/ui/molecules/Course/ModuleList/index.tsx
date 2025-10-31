import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import { Box, SxProps } from "@mui/system";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import LessonList from "../LessonList";
import React from "react";
import { useLearnerCourseStore } from "@stores/useLearnerCourseStore";

interface ModuleListProps {
  LessonListStyles?: SxProps;
  ListItemStyles?: SxProps;
}

const ModuleList = ({ LessonListStyles, ListItemStyles }: ModuleListProps) => {
  const course = useLearnerCourseStore((state) => state.course)!;

  if (!course) return <></>;
  return (
    <Box mt={4}>
      {course.modules.map((module, index) => (
        <React.Fragment key={index}>
          {index > 0 && index < course.modules.length && (
            <Divider sx={{ my: 4 }} />
          )}
          <Box>
            <Accordion
              elevation={0}
              sx={{
                bgcolor: "none",
                width: "100%",
                mx: "auto",
              }}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel1bh-content"
                id="panel1bh-header"
                sx={{
                  bgcolor: "none",
                  width: "100%",
                  p: 0,
                  ">.MuiAccordionSummary-content": {
                    m: 0,
                  },
                }}
              >
                <Stack>
                  <Typography
                    component={"h1"}
                    fontSize={{ sx: "1rem", md: "1.125rem" }}
                    color="#000"
                    fontWeight={600}
                    lineHeight={"2rem"}
                    sx={{
                      ">span": { textTransform: "uppercase", fontWeight: 600 },
                    }}
                  >
                    Module {index + 1}: <span>{module.title}</span>
                  </Typography>
                  <Typography
                    color="#6F6F6F"
                    fontSize={"0.875rem"}
                    lineHeight={"30px"}
                  >
                    {module.lessons.length} lessons
                  </Typography>
                </Stack>
              </AccordionSummary>
              <AccordionDetails
                sx={{
                  px: 0,
                }}
              >
                <LessonList
                  lessons={module.lessons}
                  sx={LessonListStyles}
                  ListItemStyles={ListItemStyles}
                />
              </AccordionDetails>
            </Accordion>
          </Box>
        </React.Fragment>
      ))}
    </Box>
  );
};

export { ModuleList };
