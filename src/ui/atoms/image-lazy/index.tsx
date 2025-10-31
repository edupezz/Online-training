import { useToggle } from "@hooks/useToggle";
import { Fade, Skeleton, SkeletonProps } from "@mui/material";
import { Box, BoxProps, SxProps } from "@mui/system";

interface ImageLazyProps extends BoxProps<"img"> {
  objectFit?: "cover" | "contain" | "fill";
  skeletonProps?: SkeletonProps;
  imageProps?: SxProps;
}
export const ImageLazyFull = ({
  src,

  objectFit,
}: ImageLazyProps) => {
  const { toggle, value } = useToggle(false);
  return (
    <Box overflow={"hidden"} width={"100vw"} height={"100%"}>
      <Box
        mx="auto"
        position={"relative"}
        sx={{
          display: "flex",
          justifyContent: "center",
          width: "100%",
          height: "720px",
        }}
      >
        <Fade in={value}>
          <Box
            aria-label="image"
            loading="lazy"
            component={"img"}
            src={src}
            width={"100%"}
            height={"100%"}
            sx={{
              opacity: value ? "1" : ".0",
              position: value ? "relative" : "absolute",
              top: "0",
              aspectRatio: "1/.5",
              objectFit: objectFit ?? "cover",
              objectPosition: "center",
              zIndex: 1,
            }}
            onLoad={toggle(true)}
          />
        </Fade>
        {!value && (
          <Skeleton
            variant="rectangular"
            width={"100%"}
            height={"100%"}
            sx={{ zIndex: -1, position: "absolute" }}
          />
        )}
      </Box>
    </Box>
  );
};

interface ImageLazyloadProps {
  objectFit?: "cover" | "contain" | "fill";
  skeletonProps?: SkeletonProps;
  width?: string;
  height?: string;
  src?: string;
}
export const ImageLazyload = ({
  src,
  height,
  width,
  objectFit,
}: ImageLazyloadProps) => {
  const { toggle, value } = useToggle(false);
  return (
    <Box overflow={"hidden"} width={"100%"} height={"100%"}>
      <Box
        mx="auto"
        position={"relative"}
        overflow={"hidden"}
        width={width ?? "1080px"}
        height={height ?? "800px"}
        sx={{ isolation: "isolate" }}
      >
        <Fade in={value}>
          <Box
            aria-label="image"
            loading="lazy"
            component={"img"}
            src={src}
            maxWidth={"100%"}
            height={"100%"}
            sx={{
              opacity: value ? "1" : ".0",
              position: value ? "relative" : "absolute",
              top: "0",
              aspectRatio: "1/.5",
              objectFit: objectFit ?? "contain",
              objectPosition: "center",
              zIndex: 1,
            }}
            onLoad={toggle(true)}
          />
        </Fade>
        {!value && (
          <Skeleton
            variant="rectangular"
            width={"100%"}
            height={"100%"}
            sx={{ zIndex: -1, position: "absolute" }}
          />
        )}
      </Box>
    </Box>
  );
};
