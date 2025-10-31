import { useDebounce } from "@hooks/useDebounced";
import { ContentSections } from "@models/Course/ContentSections";
import { Colorize, Padding } from "@mui/icons-material";
import { Box, Divider, Stack, Tooltip } from "@mui/material";
import { InputForm } from "@ui/atoms/InputForm";
import { ChangeEvent, useCallback, useEffect, useState } from "react";

interface HeaderControlProps {
  currentStyle?: ContentSections.BlockStyle;
  updateStyles: (styles: ContentSections.BlockStyle) => void;
}
const HeaderControl = ({ currentStyle, updateStyles }: HeaderControlProps) => {
  const [styles, setStyle] = useState<ContentSections.BlockStyle>(
    currentStyle ?? {}
  );
  const value = useDebounce(styles, 500);

  useEffect(() => {
    updateStyles(value);
  }, [value]);
  const updatePadding = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const value = e.currentTarget?.value;
    setStyle((old) => ({
      ...old,
      padding_top: value ?? "",
    }));
  }, []);
  const updatePaddingBottom = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const value = e.currentTarget?.value;
      setStyle((old) => ({
        ...old,
        padding_bottom: value ?? "",
      }));
    },
    []
  );

  const updateColor = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const value = e.currentTarget?.value;
    setStyle((old) => ({
      ...old,
      background_color: value ?? "",
    }));
  }, []);
  return (
    <>
      <Box display={"flex"} justifyContent="end">
        <Stack
          spacing={2}
          direction="row"
          display={"flex"}
          justifyContent={"center"}
          alignItems={"center"}
        >
          <Tooltip title="background">
            <InputForm
              name="padding"
              type={"color"}
              min={0}
              max={100}
              step={5}
              iconEnd={<Colorize />}
              boxStyles={{
                input: {
                  background: styles?.background_color,
                  height: "auto",
                  p: 1,
                  px: 2,
                  borderRadius: 0,
                },
              }}
              defaultValue={styles.background_color}
              placeholder="#ffffff"
              onChange={updateColor}
            />
          </Tooltip>
          <Tooltip title="padding top">
            <InputForm
              name="padding"
              type={"number"}
              min={0}
              max={100}
              step={5}
              iconEnd={<Padding />}
              boxStyles={{
                borderRadius: 1000,
                input: {
                  fontSize: "1rem",
                  height: "auto",
                  p: 0,
                  py: 0.4,
                  width: "3rem",
                  pl: 1,
                },
              }}
              placeholder="0"
              onChange={updatePadding}
            />
          </Tooltip>
          <Tooltip title="padding Bottom">
            <InputForm
              name="padding"
              type={"number"}
              min={0}
              max={100}
              step={5}
              iconEnd={<Padding sx={{ rotate: "180deg" }} />}
              placeholder="0"
              boxStyles={{
                borderRadius: 1000,
                input: {
                  fontSize: "1rem",
                  height: "auto",
                  p: 0,
                  py: 0.4,
                  width: "3rem",
                  pl: 1,
                },
              }}
              onChange={updatePaddingBottom}
            />
          </Tooltip>
        </Stack>
      </Box>
      <Divider />
    </>
  );
};

export { HeaderControl };
