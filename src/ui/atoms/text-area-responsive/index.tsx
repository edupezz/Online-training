import { Box, Stack, Typography } from "@mui/material";
import {
  forwardRef,
  KeyboardEvent,
  useCallback,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { BoxProps } from "@mui/system";

function PrepareStringSizes(values: string[]) {
  return values.map((value) => {
    const number = Number(value.replace("px", ""));
    if (isNaN(number)) return 0;
    return number;
  });
}
function calcHeight(
  value: string | null,
  {
    minHeight,
    lineHeight,
    padding,
    borderWidth,
  }: {
    minHeight: string;
    lineHeight: string;
    padding: string;
    borderWidth: string;
  }
) {
  const numberOfLineBreaks = (value?.match(/\n/g) || []).length;
  const [minHeightNumber, lineHeightNumber, paddingNumber, borderWidthNumber] =
    PrepareStringSizes([minHeight, lineHeight, padding, borderWidth]);
  const newHeight =
    minHeightNumber +
    numberOfLineBreaks * lineHeightNumber +
    paddingNumber +
    borderWidthNumber -
    lineHeightNumber * 2;
  return newHeight;
}

export type TextAreaResponsiveProps = {
  lineLimit?: number;
  blockBreakline?: boolean;
} & BoxProps<"textarea">;

const TextAreaResponsive = forwardRef<
  HTMLTextAreaElement | null,
  TextAreaResponsiveProps
>(
  (
    {
      blockBreakline,
      lineLimit,
      maxLength,
      defaultValue,
      ...rest
    }: TextAreaResponsiveProps,
    ref
  ) => {
    const [charCount, setCharCount] = useState<number | null>(0);
    useLayoutEffect(() => {
      defaultValue && setCharCount((defaultValue as string).length);
    }, [defaultValue]);
    const textAreaRef = useRef<HTMLTextAreaElement | null>(null);

    useImperativeHandle(ref, () => textAreaRef.current as HTMLTextAreaElement);

    const limitLineNumbers = useCallback(
      (event: KeyboardEvent<HTMLTextAreaElement>) => {
        if (event.key.toLocaleLowerCase() === "enter") {
          if (blockBreakline) {
            event.preventDefault();
            event.stopPropagation();
            return;
          }
          const text = event.currentTarget.value;
          const numberOfLineBreaks = (text?.match(/\n/g) || []).length;
          if (lineLimit && numberOfLineBreaks >= lineLimit - 1) {
            event.preventDefault();
            event.stopPropagation();
            return;
          }
        }
      },
      []
    );
    const resizePerLineBreak = useCallback(
      (event: KeyboardEvent<HTMLTextAreaElement>) => {
        const text = event.currentTarget.value;
        const numberOfLineBreaks = (text?.match(/\n/g) || []).length;
        if (
          lineLimit &&
          event.key.toLocaleLowerCase() === "enter" &&
          numberOfLineBreaks >= lineLimit - 1
        ) {
          event.preventDefault();
          event.stopPropagation();
          return;
        }
        const { minHeight, lineHeight, padding, borderWidth } =
          getComputedStyle(event.currentTarget);

        event.currentTarget.style.height = `${calcHeight(text, {
          minHeight,
          lineHeight,
          padding,
          borderWidth,
        })}px`;

        setCharCount(event.currentTarget.value.length);

        return;
      },
      []
    );

    return (
      <Stack spacing={2}>
        <Box
          defaultValue={defaultValue}
          component={"textarea"}
          placeholder="Course Title"
          onKeyUp={resizePerLineBreak}
          onKeyDown={limitLineNumbers}
          textOverflow="ellipsis"
          color={"#000"}
          bgcolor={"transparent"}
          fontSize="1rem"
          lineHeight={"1.2rem"}
          minHeight={"2rem"}
          padding="1rem"
          maxLength={maxLength}
          sx={{
            overflowY: "hidden",
            resize: "none",
            fontFamily: "'Montserrat',sans-serif",
          }}
          {...rest}
          ref={textAreaRef}
        />
        {maxLength && (
          <Box display={"flex"} justifyContent="end">
            <Typography color={"#696767"}>
              {charCount} / {maxLength}
            </Typography>
          </Box>
        )}
      </Stack>
    );
  }
);

export { TextAreaResponsive };
