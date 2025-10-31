import {
  Box,
  CircularProgress,
  Collapse,
  Fade,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Stack,
} from "@mui/material";
import {
  ArrowDownward,
  ArrowUpward,
  Delete,
  ExpandLess,
  ExpandMore,
} from "@mui/icons-material";
import { useToggle } from "@hooks/useToggle";
import { CourseModule } from "@models/Course/CourseSections";
import LessonsEditor from "../../lesson-editor";
import { useCourseStore } from "@stores/course";
import { useCallback } from "react";
import { useHandlerError } from "@utils/useHadlerError";
import { TitleInput } from "../../editor-title-input";
import useEventListener from "@hooks/useEventListener";

type ModulesItemProps = {
  module: CourseModule.Module;
  canMoveUp?: boolean;
  canMoveDown?: boolean;
};
const ModulesItem = ({ module, canMoveUp, canMoveDown }: ModulesItemProps) => {
  const { value: withFocus, toggle: toogleFocus } = useToggle(false);
  const { value: isSaving, toggle: toggleIsSaving } = useToggle(false);
  const moveModule = useCourseStore((state) => state?.moveModule);

  const updateModule = useCourseStore((state) => state?.updateModule);
  const lessons = useCourseStore((state) => state?.getModuleLessons(module.id));

  const handlerChangeTitle = useCallback(
    async (title: string) => {
      toggleIsSaving(true)();
      try {
        await updateModule({ ...module, title });
      } catch (error) {
        useHandlerError(error);
      } finally {
        toggleIsSaving(false)();
      }
    },
    [module]
  );

  const handerMoveUp = useCallback(async () => {
    toggleIsSaving(true)();
    try {
      await moveModule({ ...module, order: module.order - 1 });
    } catch (error) {
      useHandlerError(error);
    } finally {
      toggleIsSaving(false)();
    }
  }, [module]);

  const handerMoveDown = useCallback(async () => {
    toggleIsSaving(true)();

    try {
      await moveModule({ ...module, order: module.order + 1 });
    } catch (error) {
      useHandlerError(error);
    } finally {
      toggleIsSaving(false)();
    }
  }, [module]);

  const { toggle, value } = useToggle(true);

  const handlerDeleteModule = useCallback(async () => {
    useEventListener.dispatchEvent("open-delete-lesson-or-module", {
      data: module,
      type: "module",
    });
  }, [module]);

  return (
    <Box borderBottom={"1px solid #AFAFAF"} pb={1} mt={2}>
      <List>
        <ListItem
          secondaryAction={
            <Stack direction={"row"} spacing={1}>
              <IconButton onClick={toggle()}>
                {value ? <ExpandLess /> : <ExpandMore />}
              </IconButton>
              <IconButton
                onClick={handlerDeleteModule || isSaving}
                disabled={isSaving}
              >
                <Delete />
              </IconButton>
            </Stack>
          }
          onMouseOver={toogleFocus(true)}
          onMouseOut={toogleFocus(false, 50)}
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
                      onClick={handerMoveUp}
                    >
                      <ArrowUpward />
                    </IconButton>
                    <IconButton
                      disabled={!canMoveDown || isSaving}
                      onClick={handerMoveDown}
                    >
                      <ArrowDownward />
                    </IconButton>
                  </Stack>
                </Fade>
              </Stack>
            </Box>
          }
          <ListItemText
            primary={
              <TitleInput
                defaultValue={module.title}
                placeholder={`Module ${module.order}`}
                onChangeTitle={handlerChangeTitle}
              />
            }
          />
        </ListItem>

        <Collapse in={value} timeout="auto" unmountOnExit>
          <Box mt={2}>
            <LessonsEditor module={module} lessons={lessons} />
          </Box>
        </Collapse>
      </List>
    </Box>
  );
};

export { ModulesItem };
