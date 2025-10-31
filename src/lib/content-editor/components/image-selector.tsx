import { Avatar, Button, Stack, Typography } from "@mui/material";
import { Media } from "@models/Media";
import useMediaSelector from "@hooks/useMediaSelector";
import { useCallback } from "react";
import { Box } from "@mui/system";

type ImageSelectorProps = {
  onSelect?: (media: Media.MediaFile) => void;
  media?: Media.MediaFile;
  imageSrc?: string;
  label?: string;
};
const ImageSelector = ({
  label,
  imageSrc,
  media,
  onSelect,
}: ImageSelectorProps) => {
  const { selectImage } = useMediaSelector({});

  const handlerSelectImage = useCallback(async () => {
    const media = await selectImage();
    onSelect && onSelect(media);
  }, [onSelect]);

  return (
    <Stack spacing={2} width={"100%"}>
      {label && (
        <Typography
          color={(theme) => theme.palette.editor_text.main}
          textTransform={"capitalize"}
        >
          {label}
        </Typography>
      )}
      <Box
        display={"flex"}
        flexDirection={"row"}
        gap={2}
        justifyContent="start"
        alignItems="center"
        width={"100%"}
      >
        <Avatar
          variant="square"
          sx={{ width: 150, height: 100 }}
          src={
            media?.id
              ? `${import.meta.env.VITE_API_MEDIA}/media/${media.id}/view`
              : imageSrc ?? ""
          }
        />

        <Typography
          color={"#fff"}
          fontSize="0.6875rem"
          maxWidth={"25ch"}
          overflow="hidden"
          textOverflow={"ellipsis"}
        >
          {media?.file_name ?? (imageSrc ? "random image" : "")}
        </Typography>

        <Button
          variant="text"
          sx={{
            color: "#72CFCF",
            px: 1,
            py: 1,
            ml: "auto",
            justifySelf: "end",
          }}
          onClick={handlerSelectImage}
        >
          {media ? "Replace" : "Add Image"}
        </Button>
      </Box>
    </Stack>
  );
};

export { ImageSelector };
