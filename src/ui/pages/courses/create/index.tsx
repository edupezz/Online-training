import { useLayoutContext } from "@hooks/useLayoutContext";
import { Box, Container, Stack } from "@mui/material";
import { CourseHeaderEditor } from "@lib/content-editor/components/course-header-editor";
import { EditorHeader } from "@lib/content-editor/components/editor-header";
import { MediaSelector } from "@ui/organisms/media-selector";
import { useLayoutEffect } from "react";

const CreateCoursePage = () => {
  const { toogleLayoutVisibilite } = useLayoutContext();

  useLayoutEffect(() => {
    toogleLayoutVisibilite(false)();
    return toogleLayoutVisibilite(true);
  }, []);

  return (
    <Box bgcolor="#fff" height={"100vh"}>
      <Stack>
        <MediaSelector />
        <EditorHeader />
      </Stack>
      <Container>
        <Stack pt={16} spacing={2}>
          <CourseHeaderEditor />
        </Stack>
      </Container>
    </Box>
  );
};

export { CreateCoursePage };
