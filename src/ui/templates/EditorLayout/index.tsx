import { useOutlet, useParams } from "react-router-dom";
import { useQuery } from "react-query";
import CourseService from "@services/API/CourseService";
import { useLayoutEffect } from "react";
import { useCourseStore } from "@stores/course";
import { Box } from "@mui/system";
import {
  CircularProgress,
  Container,
  Fade,
  Stack,
  Typography,
} from "@mui/material";
import { MediaSelector } from "@ui/organisms/media-selector";
import { EditorHeader } from "@lib/content-editor/components/editor-header";
import { useLayoutContext } from "@hooks/useLayoutContext";
import { BreadcrumbEditor } from "./breadcrumb-editor";

const EditorLayout = () => {
  const { toogleLayoutVisibilite } = useLayoutContext();

  const outlet = useOutlet();

  const { setCourse, clear } = useCourseStore();

  const { id } = useParams();

  const { isLoading } = useQuery(
    ["course", id, setCourse],
    async () => {
      const response = await CourseService.getbyId(Number(id));
      setCourse(response);
    },
    { cacheTime: 0 }
  );

  useLayoutEffect(() => {
    toogleLayoutVisibilite(false)();

    return () => {
      clear();
      toogleLayoutVisibilite(true)();
    };
  }, []);

  if (isLoading)
    return (
      <Stack
        width={"100%"}
        direction={"row"}
        justifyContent={"center"}
        spacing={4}
        alignItems={"center"}
        bgcolor={(theme) => theme.palette.editor.main}
        height={"100vh"}
        p={8}
        color={(theme) => theme.palette.editor.contrastText}
      >
        <Typography
          color={"currentColor"}
          fontSize={"2rem"}
          textAlign={"center"}
        >
          Loading Editor
        </Typography>
        <CircularProgress
          sx={{ color: "currentColor" }}
          size={50}
          thickness={3}
          variant="indeterminate"
        />
      </Stack>
    );
  return (
    <Fade in={true} timeout={1000}>
      <Box width={"100%"} bgcolor="#fff" height={"100vh"} overflow={"scroll"}>
        <Stack>
          <MediaSelector />
          <EditorHeader />
        </Stack>
        <Container>
          <Stack py={16} spacing={2}>
            <BreadcrumbEditor />
            {outlet}
          </Stack>
        </Container>
      </Box>
    </Fade>
  );
};

export { EditorLayout };
