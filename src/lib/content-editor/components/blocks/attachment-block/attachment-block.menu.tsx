import { useBlockMenu } from "@lib/content-editor/hooks/useBlockMenu";
import { Divider, Typography } from "@mui/material";
import { Container, Stack } from "@mui/system";
import Box from "@mui/system/Box";
import { FileSelector } from "./file-selector";
import { useCallback } from "react";
import useMediaSelector from "@hooks/useMediaSelector";
import { useCourseStore } from "@stores/course";
import { Media } from "@models/Media";
import { useHandlerError } from "@utils/useHadlerError";

type AttachmentBlockMenuProps = {
  id: string;
};

const AttachmentBlockMenu = ({ id }: AttachmentBlockMenuProps) => {
  const courseId = useCourseStore((state) => state.course?.id);

  const { data, updateByKey, dbId } = useBlockMenu<"file">({ id });
  const { attachMedia, detachMedia } = useMediaSelector({
    id: dbId ?? (isNaN(Number(id)) ? courseId : id),
    type: !dbId && isNaN(Number(id)) ? "COURSE" : "BLOCK",
  });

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

  return (
    <Box width="100%" minWidth={"500px"}>
      <Container>
        <Stack color={"#fff"} spacing={2} px={2}>
          <Typography color={"#fff"}>Edit Attachment</Typography>
          <Divider sx={{ borderColor: "#495A8B" }} />
          <FileSelector media={data?.media} onSelect={handlerSelectMedia} />
        </Stack>
      </Container>
    </Box>
  );
};

export default AttachmentBlockMenu;
