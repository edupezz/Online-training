import useMediaSelector from "@hooks/useMediaSelector";
import { useBlockMenu } from "@lib/content-editor/hooks/useBlockMenu";
import { Media } from "@models/Media";
import {
  Box,
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Stack,
  Switch,
  Typography,
} from "@mui/material";
import { Container } from "@mui/system";
import { ChangeEvent, useCallback } from "react";
import { ImageSelector } from "../../image-selector";
import { useHandlerError } from "@utils/useHadlerError";
import { Loop, Remove } from "@mui/icons-material";
import { useCourseStore } from "@stores/course";

const ImageFullWidthMenu = ({ id }: { id: string }) => {
  const courseId = useCourseStore((state) => state.course?.id);
  const { data, updateByKey, dbId } = useBlockMenu<"image-full-width">({
    id,
  });
  const { attachMedia, detachMedia } = useMediaSelector({
    id: dbId ?? (isNaN(Number(id)) ? courseId : id),
    type: !dbId && isNaN(Number(id)) ? "COURSE" : "BLOCK",
  });

  const handlerChangeRandomImage = useCallback(() => {
    updateByKey(
      "image_url",
      `https://picsum.photos/seed/${String(
        new Date().getTime()
      ).trim()}/800/500`
    );
  }, []);

  const handlerRemoveMedia = useCallback(async () => {
    try {
      if (data?.media) await detachMedia(data?.media);
      updateByKey("media", undefined);
      handlerChangeRandomImage();
    } catch (error) {
      useHandlerError(error);
    }
  }, [data]);

  const handlerSelectMedia = useCallback(
    async (media: Media.MediaFile) => {
      try {
        if (data?.media) await detachMedia(data?.media);
        await attachMedia(media);
        updateByKey("media", media);
      } catch (error) {
        useHandlerError(error);
      }
    },
    [data]
  );
  const handlerEnableCaption = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const enabled = event.currentTarget.checked;
      updateByKey("enableCaption", enabled);
    },
    []
  );

  return (
    <Box width="auto" minWidth={"500px"}>
      <Container>
        <Stack color={"#fff"} spacing={2} px={2}>
          <Typography color={"#fff"}>Edit Image Full</Typography>
          <Divider sx={{ borderColor: (theme) => theme.palette.editor.dark }} />
          <Box
            display={"flex"}
            justifyContent="space-between"
            alignItems="center"
            borderBottom={"1px solid #495A8B"}
          >
            <List>
              <ListItem
                secondaryAction={
                  data?.media ? (
                    <IconButton color="error" onClick={handlerRemoveMedia}>
                      <Remove />
                    </IconButton>
                  ) : (
                    <IconButton color="info" onClick={handlerChangeRandomImage}>
                      <Loop />
                    </IconButton>
                  )
                }
              >
                <ListItemText
                  primary={
                    <Typography
                      color={(theme) => theme.palette.editor_text.main}
                    >
                      {"Image Centered"}
                    </Typography>
                  }
                />
              </ListItem>
              <ListItem>
                <ImageSelector
                  media={data?.media}
                  imageSrc={data?.image_url}
                  onSelect={handlerSelectMedia}
                />
              </ListItem>
            </List>
          </Box>
          <Typography
            fontWeight={600}
            color={(theme) => theme.palette.editor_text.light}
          >
            Caption
          </Typography>
          <ListItem>
            <Stack direction={"row"} spacing={1} alignItems="center">
              <Switch
                color="info"
                onChange={handlerEnableCaption}
                checked={data?.enableCaption}
              />
              <Typography
                fontWeight={400}
                color={(theme) => theme.palette.editor_text.light}
              >
                Enable Caption
              </Typography>
            </Stack>
          </ListItem>
        </Stack>
      </Container>
    </Box>
  );
};

export default ImageFullWidthMenu;
