import { useCallback, useState } from "react";
import { Box, Typography } from "@mui/material";

import { FileCard } from "@ui/atoms/FileCard";
import { List } from "./styles";
import { Media } from "@models/Media";
import { LoadingBox } from "@ui/atoms/LoadingBox";
import { useHandlerError } from "@utils/useHadlerError";
import { useToggle } from "@hooks/useToggle";
import { MediaGalleryModal } from "@ui/atoms/media-galery-modal";

interface MediaListProps {
  mediaList: Media.MediaFile[];
  isCalling?: boolean;
  handleDeleteMedia: (id: number) => Promise<boolean>;
}

const MediaList = ({
  mediaList,
  isCalling = false,
  handleDeleteMedia,
}: MediaListProps) => {
  const { toggle, value: open } = useToggle(false);
  const [deletedFile, setDeletedFile] = useState(false);

  const handlerOnDelete = useCallback(
    (file: Media.MediaFile) => async () => {
      if (file.attached) {
        setDeletedFile(false);
        toggle(true)();
      } else {
        setDeletedFile(true);
        if (file.id) {
          toggle(true)();
          await handleDeleteMedia(file.id);
        } else {
          useHandlerError("File id does not exists");
        }
      }
    },
    [handleDeleteMedia]
  );

  return (
    <Box sx={{ width: "94%" }}>
      {(isCalling && <LoadingBox />) || (
        <List>
          <Box
            sx={{
              backgroundColor: { sm: "none", md: "none" },
              width: "100%",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(264px, auto))",
              gridGap: "22px",
            }}
          >
            {mediaList.map((file) => (
              <FileCard
                file={file}
                key={file.id!}
                onDelete={handlerOnDelete(file)}
              />
            ))}
          </Box>
        </List>
      )}
      <MediaGalleryModal
        open={open}
        onClose={toggle(false)}
        deletedFile={deletedFile}
      />
    </Box>
  );
};

export default MediaList;
