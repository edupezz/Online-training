import { ChevronLeft, Visibility } from "@mui/icons-material";
import { Box, Button, IconButton, Toolbar, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { ROUTES } from "@contrains/RoutesPaths";
import { useCourseStore } from "@stores/course";
import { useCallback } from "react";
import useEventListener from "@hooks/useEventListener";
import { StatusView } from "./status-view";

const EditorHeader = () => {
  const id = useCourseStore((state) => state.course?.id);
  return (
    <Box
      width={"100%"}
      borderBottom="1px"
      borderColor={"#E2E2E2"}
      position="fixed"
      bgcolor={"#F6F6F6"}
      zIndex={100}
      sx={{
        backdropFilter: "blur(4px)",
      }}
      boxShadow="0 0 1px black"
    >
      <Toolbar>
        <Link to="../.." relative="path">
          <IconButton
            sx={{
              display: "flex",
              borderRadius: 2,
              alignItems: "center",
              fontSize: "1.4375rem",

              ":hover": {
                borderRadius: "none",
              },
            }}
          >
            <ChevronLeft />
            <Typography
              display={"flex"}
              alignItems={"center"}
              fontSize={"inherit"}
            >
              Course
            </Typography>
          </IconButton>
        </Link>
        <StatusView />

        <Box>
          {id !== null && (
            <Link to={`/${ROUTES.LEARNING.BASE}/${id}`} target="_blank">
              <Button
                sx={{
                  p: 1,
                  px: 4,
                  borderRadius: 100,
                  background: "#B8C4BB",

                  color: "#061235",
                }}
                variant="contained"
                color="secondary"
                startIcon={<Visibility sx={{ color: "#393E41" }} />}
              >
                Preview Course
              </Button>
            </Link>
          )}
        </Box>
      </Toolbar>
    </Box>
  );
};

export { EditorHeader };
