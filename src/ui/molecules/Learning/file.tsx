import { ContentSections } from "@models/Course/ContentSections";
import { Download } from "@mui/icons-material";
import { Avatar, IconButton, Typography } from "@mui/material";
import { Box, Container } from "@mui/system";
import { FileIcon } from "@ui/icons/FIleIcon";
import { JPGIcon } from "@ui/icons/JPGFIle";
import { PDFIcon } from "@ui/icons/PDFIcon";
import { PNGIcon } from "@ui/icons/PNGFIle";
import { NumberFormatter } from "@utils/numberFormatter";
import { ReactElement } from "react";

const FileTypesIcon: { [key: string]: ReactElement } = {
  pdf: <PDFIcon />,
  jpg: <JPGIcon />,
  png: <PNGIcon />,
};

type FileProps = { data: Partial<ContentSections.File["data"]> };
const File = ({ data: { media, styles } }: FileProps) => {
  return (
    <Box bgcolor={styles?.background_color}>
      <Container>
        <Box
          borderColor={"#C8C8C8"}
          color={"#C8C8C8"}
          sx={{
            ":hover": {
              color: "#C8C8C8",
            },
            ":hover svg": {
              color: "#F2BE2B",
            },
          }}
          display={"flex"}
          border={1}
          p={4}
        >
          {media?.file_extension ? (
            FileTypesIcon[media.file_extension]
          ) : (
            <Avatar
              variant="rounded"
              sx={{
                bgcolor: "transparent",
                ">svg": {
                  width: 64,
                  height: 64,
                },
              }}
            >
              <FileIcon />
            </Avatar>
          )}

          <Box
            ml={2}
            display="flex"
            justifyContent={"space-between"}
            alignItems="center"
            width={"100%"}
          >
            <Box>
              <Typography fontWeight={600} fontSize={"1.5rem"} color="#383838">
                {media?.file_name ?? "No File"}
              </Typography>
              <Typography fontWeight={400} color="#383838">
                {media?.file_size
                  ? NumberFormatter.file_size(media?.file_size)
                  : "-"}
              </Typography>
            </Box>

            {media?.id ? (
              <Box
                component={"a"}
                download={true}
                target="_blank"
                rel="noopener noreferrer"
                color={"currentColor"}
                href={
                  media?.id
                    ? `${import.meta.env.VITE_API_MEDIA}/media/${
                        media?.id
                      }/view`
                    : ""
                }
              >
                <Download />
              </Box>
            ) : (
              <Typography>No Media Selected</Typography>
            )}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export { File };
