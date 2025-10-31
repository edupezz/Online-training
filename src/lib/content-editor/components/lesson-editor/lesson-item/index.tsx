import {
  Box,
  CircularProgress,
  Fade,
  IconButton,
  ListItem,
  ListItemText,
  Stack,
} from "@mui/material";
import { ArrowDownward, ArrowUpward, Cached, Edit } from "@mui/icons-material";
import { useToggle } from "@hooks/useToggle";
import Delete from "@mui/icons-material/Delete";
import { Lessons } from "@models/Lessons";
import { useCallback } from "react";
import { useCourseStore } from "@stores/course";
import { useHandlerError } from "@utils/useHadlerError";
import { LessonIconSelector } from "./lesson-icon-selector";
import { TitleInput } from "../../editor-title-input";
import { Link } from "react-router-dom";
import useEventListener from "@hooks/useEventListener";

type LessonsItemProps = {
  lesson: Omit<Lessons, "blocks">;
  canMoveUp?: boolean;
  canMoveDown?: boolean;
  onRemove: () => void;
};
const LessonsItem = ({
  canMoveDown,
  canMoveUp,
  lesson,
  onRemove,
}: LessonsItemProps) => {
  const { value: withFocus, toggle: toogleFocus } = useToggle(false);
  const { value: isSaving, toggle: toggleIsSaving } = useToggle(false);

  const updateLesson = useCourseStore((state) => state.updateLesson);
  const updateLessonModule = useCourseStore(
    (state) => state.updateLessonModule
  );

  const moveLesson = useCourseStore((state) => state.moveLesson);

  const handlerMoveDown = useCallback(async () => {
    toggleIsSaving(true)();
    try {
      await moveLesson({ ...lesson, order: lesson.order! + 1 });
    } catch (error) {
      useHandlerError(error);
    } finally {
      toggleIsSaving(false)();
    }
  }, [lesson]);

  const handlerMoveUp = useCallback(async () => {
    toggleIsSaving(true)();
    try {
      await moveLesson({ ...lesson, order: lesson.order! - 1 });
    } catch (error) {
      useHandlerError(error);
    } finally {
      toggleIsSaving(false)();
    }
  }, [lesson]);

  const handlerChangeTitle = useCallback(
    async (title: string) => {
      toggleIsSaving(true)();
      try {
        await updateLesson({ ...lesson, title });
      } catch (error) {
        useHandlerError(error);
      } finally {
        toggleIsSaving(false)();
      }
    },
    [lesson]
  );
  const getNewModule = useCallback(() => {
    useEventListener.dispatchEvent("open-change-lesson-module", { lesson });
    return new Promise<number | undefined>((resolve) => {
      useEventListener.onEvent(
        "set-module-change-lesson-module",
        (data: { module_id?: number }) => {
          return resolve(data?.module_id);
        }
      );
    });
  }, [lesson]);

  const handlerMoveModule = useCallback(async () => {
    const newModuleId = await getNewModule();
    if (newModuleId === undefined) return;

    toggleIsSaving(true)();
    try {
      await updateLessonModule(lesson.id, newModuleId > 0 ? newModuleId : null);
    } catch (error) {
      useHandlerError(error);
    } finally {
      toggleIsSaving(false)();
    }
  }, []);

  const handlerChangeIcon = useCallback(
    async (icon: Lessons.LessonTypes) => {
      toggleIsSaving(true)();
      try {
        await updateLesson({ ...lesson, icon, type: icon });
      } catch (error) {
        useHandlerError(error);
      } finally {
        toggleIsSaving(false)();
      }
    },
    [lesson]
  );

  return (
    <ListItem
      onMouseOver={toogleFocus(true)}
      onMouseOut={toogleFocus(false, 50)}
      secondaryAction={
        <Stack direction={"row"} spacing={1}>
          <Link to={`lesson/${lesson.id}`}>
            <IconButton disabled={isSaving}>
              <Edit />
            </IconButton>
          </Link>
          <IconButton disabled={isSaving} onClick={onRemove}>
            <Delete />
          </IconButton>
        </Stack>
      }
    >
      {
        <Box
          position={"absolute"}
          left={0}
          sx={{
            translate: " calc(-100% + -10%) 0",
          }}
        >
          <Stack spacing={2} alignItems="center" direction={"row-reverse"}>
            {isSaving && <CircularProgress size={"1rem"} />}
            <Fade in={withFocus}>
              <Stack spacing={1} direction="row">
                <IconButton
                  disabled={!canMoveUp || isSaving}
                  onClick={handlerMoveUp}
                >
                  <ArrowUpward />
                </IconButton>
                <IconButton
                  disabled={!canMoveDown || isSaving}
                  onClick={handlerMoveDown}
                >
                  <ArrowDownward />
                </IconButton>
                <IconButton onClick={handlerMoveModule}>
                  <Cached />
                </IconButton>
              </Stack>
            </Fade>
          </Stack>
        </Box>
      }
      <ListItemText
        primary={
          <Stack direction={"row"} spacing={1}>
            <LessonIconSelector
              icon={lesson.icon ?? lesson.type}
              onChange={handlerChangeIcon}
              disabled={isSaving}
            />
            <TitleInput
              placeholder={`Lesson Title`}
              defaultValue={lesson.title}
              onChangeTitle={handlerChangeTitle}
            />
          </Stack>
        }
      />
    </ListItem>
  );
};

export { LessonsItem };
