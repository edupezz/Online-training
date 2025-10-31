import { useObservable } from "@hooks/useObservable";
import React, { ReactElement, ReactNode, useCallback, useRef } from "react";
import { Fade, Box } from "@mui/material";
import { ContentSections } from "@models/Course/ContentSections";
import { useLearnerCourseStore } from "@stores/useLearnerCourseStore";
import { useLearnerStore } from "@stores/useLearnerStore";
import { useHandlerError } from "@utils/useHadlerError";
import LessonsService from "@services/API/LessonsService";
import { useLessonAction } from "@hooks/lessons/useLessonActions";
import { useBlockApiAction } from "@hooks/lessons/useBlockApiActions";

type FadeInObservableProps = {
  children: ReactNode | ReactNode[];
  block: ContentSections.Section;
  progressEvents?: boolean;
};

const blocksWitoutProgress: (keyof ContentSections.ContentSectionsBase)[] = [
  "check-match",
  "sorting",
  "divider-continue",
  "text-box",
];

const FadeInBlockObservable = ({
  children,
  block,
  progressEvents,
}: FadeInObservableProps) => {
  const { finishBlock } = useBlockApiAction();
  const user = useLearnerStore((state) => state.user);
  const currentLesson = useLearnerCourseStore((state) => state.currentLesson);
  const updateLessonProgress = useLearnerCourseStore(
    (state) => state.updateLessonProgress
  );
  const isDone = useRef(block.done ?? false);

  const ref = useRef<HTMLDivElement>(null);

  const handlerProgress = useCallback(async () => {
    if (
      isDone.current ||
      !user ||
      !currentLesson ||
      blocksWitoutProgress.includes(block.type)
    )
      return;

    try {
      await finishBlock(block, currentLesson);
      isDone.current = true;
      const { lesson_id } = block;
      const lesson = await LessonsService.getbyId(lesson_id!);
      updateLessonProgress(lesson_id!, lesson.data.progress!);
    } catch (error) {
      useHandlerError(error);
    }
  }, [user, currentLesson, updateLessonProgress, block]);

  const onScreen = useObservable(ref, {
    once: true,
    margin: "-30%",
    onShow: progressEvents ? handlerProgress : undefined,
  });
  if (blocksWitoutProgress.includes(block.type))
    return (
      <Fade
        in={block.done === true ? block.done : onScreen}
        timeout={{ appear: 400, enter: 600 }}
      >
        <Box ref={ref}>
          {React.Children.map(children, (ch) =>
            React.cloneElement(ch! as ReactElement, {
              enableProgress: true,
              block,
              lesson: currentLesson,
            })
          )}
        </Box>
      </Fade>
    );
  return (
    <Fade
      in={block.done === true ? block.done : onScreen}
      timeout={{ appear: 400, enter: 600 }}
    >
      <Box ref={ref}>{children}</Box>
    </Fade>
  );
};

export { FadeInBlockObservable };
