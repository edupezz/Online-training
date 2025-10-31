import { useCheckMatch } from "@lib/content-editor/context/blocks/check-match-contenxt";
import { Stack, Switch, Typography } from "@mui/material";
import { ChangeEvent, useCallback } from "react";
import { TitleInput } from "../../../title-input";
import { ContentSections } from "@models/Course/ContentSections";
import { TextAreaEditor } from "@ui/atoms/TextAreaEditor";

const CheckMatchBannerFrom = () => {
  const { data, updateCheckMatch } = useCheckMatch();

  const updateBannerTitle = useCallback(
    (title: string) => {
      const banner = data?.banner ?? ({} as ContentSections.CheckMatchBanner);
      banner.title = title;
      updateCheckMatch({ banner });
    },
    [data, updateCheckMatch]
  );

  const updateBannerDescription = useCallback(
    (description: string) => {
      const banner = data?.banner ?? ({} as ContentSections.CheckMatchBanner);
      banner.description = description;
      updateCheckMatch({ banner });
    },
    [data, updateCheckMatch]
  );
  const handlerChangeHasBanner = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const hasBanner = event.currentTarget.checked;

      if (hasBanner)
        updateCheckMatch({
          banner: { title: "Banner Title", description: "Banner Description" },
        });
      else {
        updateCheckMatch({
          banner: undefined,
        });
      }
    },
    [data, updateCheckMatch]
  );
  return (
    <Stack spacing={2}>
      <Typography
        fontWeight={600}
        color={(theme) => theme.palette.editor_text.dark}
      >
        Banner
      </Typography>

      <Stack spacing={4}>
        <Stack direction={"row"} spacing={1} alignItems="center">
          <Switch
            color="info"
            onChange={handlerChangeHasBanner}
            checked={!!data?.banner}
          />
          <Typography
            fontWeight={400}
            color={(theme) => theme.palette.editor_text.light}
          >
            Has Banner
          </Typography>
        </Stack>
        {data?.banner && (
          <Stack spacing={4}>
            <Stack>
              <TitleInput
                label="Tile"
                onChange={updateBannerTitle}
                title={data?.banner?.title}
              />
            </Stack>

            <TextAreaEditor
              label="Description"
              defaultValue={data.banner.description}
              onChangeDebounced={updateBannerDescription}
              border="none"
              color={"#fff"}
              borderBottom={(theme) => `2px solid ${theme.palette.editor.dark}`}
            />
          </Stack>
        )}
      </Stack>
    </Stack>
  );
};

export { CheckMatchBannerFrom };
