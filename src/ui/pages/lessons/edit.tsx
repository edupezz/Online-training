import { useEffect, useLayoutEffect } from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "react-query";
import shallow from "zustand/shallow";
import { Box, Container, Divider } from "@mui/material";
import { ContentEditor } from "@lib/content-editor";
import { LessonHeaderEditor } from "@ui/molecules/lesson-header-editor";
import { useLessonStore } from "@stores/lesson";
import LessonsService from "@services/API/LessonsService";
import { LoadingBox } from "@ui/atoms/LoadingBox";
import { useHandlerError } from "@utils/useHadlerError";
import { useLayoutContext } from "@hooks/useLayoutContext";
import { Stack } from "@mui/system";

let updateTimer: any = null;

const EditLessonsPage = () => {
  const save = useLessonStore((state) => state.save);

  const { toogleLayoutVisibilite } = useLayoutContext();

  useLayoutEffect(() => {
    toogleLayoutVisibilite(false)();
  }, []);
  const setLesson = useLessonStore((state) => state.setLesson);
  const clear = useLessonStore((state) => state.clear);

  const content = useLessonStore((state) => state.blocks);
  const editorData = { blocks: content ?? [] };
  const { lessonId } = useParams();

  const { isLoading, refetch, error } = useQuery(
    ["lesson", lessonId],
    async ({ signal }) => {
      const response = await LessonsService.setSignal(signal).getbyId(
        Number(lessonId)
      );
      setLesson(response.data);
    },
    { refetchInterval: 0, refetchOnWindowFocus: false }
  );
  useEffect(() => {
    return useLessonStore.subscribe(
      (state) => [state.lesson?.title],
      (state, old) => {
        if (
          state.some((item) => item === undefined) ||
          old.some((item) => item === undefined)
        ) {
          clearInterval(updateTimer as any);
          return;
        }
        clearInterval(updateTimer);
        updateTimer = setTimeout(async () => {
          try {
            await save();
          } catch (error) {
            useHandlerError(error);
          }
        }, 500);
      },
      { equalityFn: shallow }
    );
  }, []);

  useLayoutEffect(() => {
    !isLoading && refetch();
    return () => {
      clear();
    };
  }, []);

  if (error) return <Box>Error on get lesson content</Box>;

  if (isLoading || !content)
    return (
      <Box>
        <LoadingBox size={200} />
      </Box>
    );
  return (
    <Container>
      <Stack spacing={4}>
        <LessonHeaderEditor />
        <Divider sx={{ borderColor: "rgba( 0 0 0 / 10%)" }} />

        {content && (
          <ContentEditor
            content={editorData}
            activeTools={"all"}
            parentType="lesson"
            parentId={Number(lessonId!)}
          />
        )}
      </Stack>
    </Container>
  );
};

export { EditLessonsPage };
