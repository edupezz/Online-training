import { useControlledInput } from "@hooks/useControlledInput";
import { useLayoutContext } from "@hooks/useLayoutContext";
import { useToggle } from "@hooks/useToggle";
import { Typography } from "@mui/material";
import { useCourseStore } from "@stores/course";
import { useHandlerError } from "@utils/useHadlerError";
import { useRef } from "react";

type ModuleAndLessonsTitleInputProps = {
  modules_id?: number;
  moduleActualOrder?: number;
};
const ModuleAndLessonsTitleInput = ({
  modules_id,
  moduleActualOrder,
}: ModuleAndLessonsTitleInputProps) => {
  const createModule = useCourseStore((state) => state.createModule);
  const { scrollToBottom } = useLayoutContext();
  const { toggle: toggleIsSubmiting, value: isSubmiting } = useToggle(false);
  const addLesson = useCourseStore((state) => state?.addLesson);

  const inputRef = useRef<HTMLInputElement>(null);

  const handlerAddModule = async () => {
    try {
      toggleIsSubmiting(true)();
      if (value.trim() === "") throw Error("Module Title Can`t be empty");
      await createModule({
        title: value,
        order: moduleActualOrder ? moduleActualOrder + 1 : undefined,
      });
      scrollToBottom();
      reset();
    } catch (error) {
      useHandlerError(error);
    } finally {
      toggleIsSubmiting(false)();
    }
  };

  const handlerAddLesson = async () => {
    try {
      toggleIsSubmiting(true)();
      if (value.trim() === "") throw Error("Lesson Title Can`t be empty");
      await addLesson({ title: value, module_id: modules_id });
      reset();
    } catch (error) {
      useHandlerError(error);
    } finally {
      toggleIsSubmiting(false)();
    }
  };

  const { value, isEmpty, reset, events } = useControlledInput({
    validateEmpty: true,
    onKey: [
      {
        key: "enter",
        action: handlerAddLesson,
      },
      {
        key: "enter",
        action: handlerAddModule,
        shift: true,
      },
    ],
  });

  return (
    <Typography
      value={value}
      disabled={isSubmiting}
      sx={{
        border: "none",
        borderBottom: isEmpty ? "1px solid red" : "none",
        color: isEmpty ? "red" : "currentcolor",
        ":disabled": {
          opacity: 0.4,
        },
        width: "80%",
      }}
      component={"input"}
      ref={inputRef}
      placeholder={`Lesson or Module Title`}
      {...events}
    />
  );
};

export { ModuleAndLessonsTitleInput };
