import useEventListener from "@hooks/useEventListener";
import { useToggle } from "@hooks/useToggle";
import { Lessons } from "@models/Lessons";
import { Box } from "@mui/system";
import { SimpleModal } from "@ui/atoms/SimpleModal";
import { useCallback, useEffect, useRef, useState } from "react";
import { SelectDebounced } from "../select-debounced";
import { useCourseStore } from "@stores/course";
import { Button, Container, Stack, Typography } from "@mui/material";

const ChangeLessonModuleModal = () => {
  const [lesson, setLesson] = useState<Partial<Lessons> | null>(null);
  const moduleId = useRef<string | null>(null);

  const modules = useCourseStore((state) => state.modules);
  const modulesOptions = modules!.reduce(
    (list, module) => {
      list.push({
        label: module.title,
        value: String(module.id),
      });
      return list;
    },
    [{ label: "Course Introduction", value: 0 }] as any[]
  );

  const { value: open, toggle } = useToggle();

  const handlerOpen = useCallback((data: { lesson?: Partial<Lessons> }) => {
    if (!data?.lesson) return;
    setLesson(data.lesson);
    toggle(true)();
  }, []);

  const handlerChangeModule = useCallback((value: string) => {
    moduleId.current = value;
  }, []);

  const handlerClose = useCallback(() => {
    setLesson(null);
    moduleId.current = null;
    toggle(false)();
  }, []);

  const handlerConfirmModuleChange = useCallback(() => {
    useEventListener.dispatchEvent("set-module-change-lesson-module", {
      module_id: Number(moduleId.current),
    });
    handlerClose();
  }, [handlerClose]);

  useEffect(() => {
    return useEventListener.onEvent("open-change-lesson-module", handlerOpen);
  }, []);
  return (
    <SimpleModal
      open={open}
      aria-labelledby="modal-change-lesson-module"
      aria-describedby="modal-change-lesson-module"
    >
      <Box minWidth={"500px"} bgcolor={"#061235"} p={4} borderRadius={4}>
        <Container>
          <Typography
            color={"#fff"}
            fontSize={"1.625rem"}
            lineHeight="2rem"
            fontWeight={600}
          >
            Change lesson module
          </Typography>

          <Stack spacing={4} mt={3}>
            <Typography
              color={"#fff"}
              fontSize={"1.2rem"}
              fontWeight={600}
              lineHeight="2rem"
            >
              Which module do you want to move this lesson to?
            </Typography>
            <SelectDebounced
              placeholder="Select a module"
              onChange={handlerChangeModule}
              options={modulesOptions.filter((option) => {
                return option.value != (lesson?.module_id ?? 0);
              })}
            />
            <Box display={"flex"} justifyContent="end" gap={4}>
              <Button
                variant="contained"
                color="editor"
                sx={{ px: 4 }}
                onClick={handlerConfirmModuleChange}
              >
                Accept
              </Button>
              <Button
                variant="outlined"
                color="editor"
                sx={{ px: 4 }}
                onClick={handlerClose}
              >
                Reject
              </Button>
            </Box>
          </Stack>
        </Container>
      </Box>
    </SimpleModal>
  );
};

export { ChangeLessonModuleModal };
