import { useLessonStore } from "@stores/lesson";
import { TextAreaResponsive } from "@ui/atoms/text-area-responsive";
import { ChangeEvent, useCallback } from "react";

const LessonHeaderEditor = () => {
  const title = useLessonStore((state) => state.lesson?.title);
  const updateLesson = useLessonStore((state) => state.update);

  const handlerChangeTitle = useCallback(
    (event: ChangeEvent<HTMLTextAreaElement>) => {
      updateLesson("title", event.currentTarget.value);
    },
    []
  );

  return (
    <TextAreaResponsive
      defaultValue={title}
      lineLimit={1}
      blockBreakline
      maxLength={75}
      placeholder="Lesson Title"
      border={"none"}
      minHeight={{
        xs: "calc(2.2rem*3)",
        sm: "calc(2.2rem*3)",
        md: "calc(3rem*3)",
      }}
      fontSize={{ xs: "2rem", sm: "2rem", md: "2.8rem" }}
      lineHeight={{ xs: "2.2rem", sm: "2.2rem", md: "3rem" }}
      fontWeight="600"
      color={"#262626"}
      onChange={handlerChangeTitle}
    />
  );
};

export { LessonHeaderEditor };
