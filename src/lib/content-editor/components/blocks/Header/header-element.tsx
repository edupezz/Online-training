import { ContentSections } from "@models/Course/ContentSections";
import { Stack } from "@mui/system";
import { Heading } from "@ui/molecules/Learning/heading";
import { forwardRef, useCallback, useImperativeHandle } from "react";
import { HeaderControl } from "./header-control";
import { ComponentRef } from "@lib/content-editor/@types/blocks";
import { useToggle } from "@hooks/useToggle";
import { useBlock } from "@lib/content-editor/hooks/useBlock";
import { useLessonStore } from "@stores/lesson";

export type HeaderElementRef = ComponentRef<
  "heading",
  {
    toggleToolBar: () => void;
    changeLevel: (level: "h1" | "h2") => void;
  }
> | null;

interface HeaderElementNodeProps {
  id: string | number;
  data: Partial<ContentSections.Heading["data"]>;
}
const HeaderElementNode = forwardRef<HeaderElementRef, HeaderElementNodeProps>(
  ({ id, data }, ref) => {
    const lesson_id = useLessonStore((state) => state.lesson?.id);

    const { currentData, updateStyles, getContent, setContent, register } =
      useBlock<"heading">({ initialData: data });

    const { value: showToolBar, toggle } = useToggle(false);
    const changeLevel = useCallback((level: "h1" | "h2") => {
      setContent({ level: level });
    }, []);

    useImperativeHandle(
      ref,
      () => {
        return {
          lesson_id,
          actions: {
            updateStyles,
            getContent,
            setContent,
            toggleToolBar: toggle(),
            changeLevel,
          },
          data: currentData,
        };
      },
      [currentData]
    );

    return (
      <Stack spacing={2}>
        {showToolBar && (
          <HeaderControl
            currentStyle={currentData.styles}
            updateStyles={updateStyles}
          />
        )}
        <Heading editable={true} data={currentData} ref={register("heading")} />
      </Stack>
    );
  }
);

export { HeaderElementNode };
