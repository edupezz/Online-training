import { Avatar, Button, Stack, Typography } from "@mui/material";
import { Media } from "@models/Media";
import useMediaSelector from "@hooks/useMediaSelector";
import { ReactElement, useCallback } from "react";
import { Box } from "@mui/system";
import { PDFIcon } from "@ui/icons/PDFIcon";
import { JPGIcon } from "@ui/icons/JPGFIle";
import { PNGIcon } from "@ui/icons/PNGFIle";
import { FileIcon } from "@ui/icons/FIleIcon";

const FileIconType: { [key: string]: ReactElement } = {
  pdf: <PDFIcon />,
  jpg: <JPGIcon />,
  png: <PNGIcon />,
};

type FileSelectorProps = {
  onSelect?: (media: Media.MediaFile) => {};
  media?: Media.MediaFile;
  imageSrc?: string;
  label?: string;
};
const FileSelector = ({
  label,
  imageSrc,
  media,
  onSelect,
}: FileSelectorProps) => {
  const { selectImage } = useMediaSelector({ file_types: ["pdf"] });

  const handlerSelectImage = useCallback(async () => {
    const media = await selectImage();
    onSelect && onSelect(media);
  }, [onSelect]);

  return (
    <Stack spacing={2} width={"100%"}>
      {label && (
        <Typography color={(theme) => theme.palette.editor_text.main as string}>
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
        {
          <Avatar
            variant="square"
            sx={{
              width: 150,
              height: 100,
              bgcolor: "transparent",
              ">svg": {
                width: 64,
                height: 64,
              },
            }}
          >
            {media?.file_extension ? (
              FileIconType[media?.file_extension]
            ) : (
              <FileIcon />
            )}
          </Avatar>
        }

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
          {media ? "Replace" : "Select media"}
        </Button>
      </Box>
    </Stack>
  );
};

export { FileSelector };
