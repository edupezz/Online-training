import React, {
  Suspense,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
} from "react";
import { Stack } from "@mui/material";
import { useCourseStore } from "@stores/course";
import { LoadingBox } from "@ui/atoms/LoadingBox";
import { Container } from "@mui/system";
import { CourseHeaderEditor } from "@lib/content-editor/components/course-header-editor";

const ModuleAndLessonsCreator = React.lazy(
  () =>
    import(
      "../../../../../lib/content-editor/components/module-and-lesson-creator"
    )
);

import shallow from "zustand/shallow";

import { CourseContentEditor } from "./course-content-editor";
import { useHandlerError } from "@utils/useHadlerError";
import { useLayoutContext } from "@hooks/useLayoutContext";

let updateTimer: any = null;
const CourseEdit = () => {
  const { toogleLayoutVisibilite } = useLayoutContext();

  useLayoutEffect(() => {
    toogleLayoutVisibilite(false)();
  }, []);
  const save = useCourseStore((state) => state.save);

  useEffect(() => {
    return useCourseStore.subscribe(
      (state) => [
        state.course?.status,
        state.course?.title,
        state.course?.banner_url,
        state.course?.language,
        state.course?.content,
      ],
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

  return (
    <Container>
      <Stack spacing={4}>
        <CourseHeaderEditor />
        <CourseContentEditor />
        <Suspense fallback={<LoadingBox size={100} />}>
          <ModuleAndLessonsCreator />
        </Suspense>
      </Stack>
    </Container>
  );
};

export { CourseEdit };
