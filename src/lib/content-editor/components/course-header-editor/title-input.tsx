import React, { ChangeEvent, useCallback, useEffect } from "react";

import { TextAreaResponsive } from "@ui/atoms/text-area-responsive";
import { useCourseStore } from "@stores/course";

const TitleEditor: React.FC = () => {
  const title = useCourseStore((state) => state.course?.title);
  const updateCourse = useCourseStore((state) => state.update);

  const handlerChangeTitle = useCallback(
    (event: ChangeEvent<HTMLTextAreaElement>) => {
      updateCourse("title", event.currentTarget.value);
    },
    []
  );

  return (
    <TextAreaResponsive
      defaultValue={title}
      lineLimit={4}
      maxLength={75}
      placeholder="Course Title"
      border={"none"}
      minHeight={{
        xs: "calc(2.2rem*4)",
        sm: "calc(2.2rem*4)",
        md: "calc(3rem*4)",
      }}
      fontSize={{ xs: "2rem", sm: "2rem", md: "2.8rem" }}
      lineHeight={{ xs: "2.2rem", sm: "2.2rem", md: "3rem" }}
      fontWeight="600"
      color={"#262626"}
      onChange={handlerChangeTitle}
    />
  );
};

export { TitleEditor };
