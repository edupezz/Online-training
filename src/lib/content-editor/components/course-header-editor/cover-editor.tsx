import { MoreVert } from "@mui/icons-material";
import { Box, CircularProgress } from "@mui/material";
import { ImageLazyload } from "@ui/atoms/image-lazy";
import { useCourseStore } from "@stores/course";
import { useCallback } from "react";
import { Dropdown } from "@ui/atoms/Dropdown";
import { Media } from "@models/Media";
import { useToggle } from "@hooks/useToggle";
import { useHandlerError } from "@utils/useHadlerError";
import useMediaSelector from "@hooks/useMediaSelector";

type CoverEditorProps = {
  onSelect: (media: Media.MediaFile) => Promise<void>;
  onRemove: () => Promise<void>;
};
const CoverEditor = ({ onSelect, onRemove }: CoverEditorProps) => {
  const { value, toggle } = useToggle();
  const updateCourse = useCourseStore((state) => state.update);
  const banner_url = useCourseStore((state) => state.course?.banner_url);
  const banner = useCourseStore((state) => state.course?.banner);
  const id = useCourseStore((state) => state.course?.id);

  const { attachMedia, detachMedia, selectImage } = useMediaSelector({
    id,
    type: "COURSE",
  });

  const handlerRemoveImage = useCallback(async () => {
    toggle(true)();
    try {
      banner && detachMedia(banner);
      updateCourse("banner", undefined);
      updateCourse(
        "banner_url",
        `https://picsum.photos/seed/${String(
          new Date().getTime()
        ).trim()}/800/600`
      );
    } catch (error) {
      useHandlerError(error);
    } finally {
      toggle(false)();
    }
  }, [onRemove, banner]);

  const handlerSelectImage = useCallback(async () => {
    const media = await selectImage();
    try {
      toggle(true)();
      await attachMedia(media);
      await onSelect(media);
    } catch (error) {
      useHandlerError(error);
    } finally {
      toggle(false)();
    }
  }, [onSelect]);
  return (
    <Box
      overflow={"hidden"}
      borderRadius={4}
      width={{ xs: "80%", sm: "100%", md: "350px" }}
      mb={{ sx: 4, sm: 4, md: 0 }}
      height={{ xs: "200px", sm: "100%", md: "350px" }}
      display="flex"
      sx={{
        position: "relative",
      }}
      boxShadow={banner_url ? "none" : "0 0 3px"}
    >
      <Dropdown
        disabled={value}
        ButtonStyle={{
          background: "#000",
          color: "#fff",
          ":hover": {
            color: "#000",
            bgcolor: "#F2BE2B",
          },
        }}
        hiddePlaceholderOnOpen={true}
        onlyIcon={true}
        options={[
          { label: "Change cover", onClick: handlerSelectImage },
          { label: "Remove image", onClick: handlerRemoveImage },
        ]}
        sx={{
          position: "absolute",
          zIndex: 5,
          top: "18px",
          right: "18px",
        }}
        icon={
          !value ? (
            <MoreVert sx={{ color: "inherit" }} />
          ) : (
            <CircularProgress color="secondary" size={"2rem"} />
          )
        }
      />
      {(banner_url || banner) && (
        <ImageLazyload
          src={
            banner
              ? `${import.meta.env.VITE_API_MEDIA}/media/${banner.id!}/view`
              : banner_url
          }
          objectFit="cover"
          height={"350px"}
        />
      )}
    </Box>
  );
};

export { CoverEditor };
export { CoverEditor as default };
