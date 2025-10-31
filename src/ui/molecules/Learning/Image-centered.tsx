import { ContentSections } from "@models/Course/ContentSections";
import { Box, Container, Divider, Fade, Typography } from "@mui/material";
import { Stack } from "@mui/system";
import { ImageLazyload } from "@ui/atoms/image-lazy";
import { forwardRef } from "react";

interface ImageCenteredProps {
  editable: boolean;
  data: Partial<ContentSections.ImageCentered["data"]>;
}
const ImageCentered = forwardRef<HTMLElement, ImageCenteredProps>(
  (
    { editable, data: { caption, image_url, styles, media, enableCaption } },
    ref
  ) => {
    return (
      <Box
        bgcolor={styles?.background_color ?? ""}
        pt={styles?.padding_top ? `${styles.padding_top}px` : 4}
        pb={styles?.padding_bottom ? `${styles.padding_bottom}px` : 4}
      >
        <Container>
          <Stack component={"figure"} spacing={2.5}>
            <ImageLazyload
              src={
                media?.id
                  ? `${import.meta.env.VITE_API_MEDIA}/media/${media.id}/view`
                  : image_url
              }
              height="500px"
              width="1080px"
            />
            <Fade in={enableCaption !== false}>
              <Stack component={"figcaption"} spacing={2.5}>
                <Typography
                  fontSize={{ xs: "1rem", sm: "1rem", md: "1.125rem" }}
                  fontWeight={400}
                  color="#929292"
                  lineHeight={{ xs: "1.25rem", sm: "1.25rem", md: "2rem" }}
                  ref={ref}
                  dangerouslySetInnerHTML={{ __html: caption ?? "" }}
                  contentEditable={editable}
                  suppressContentEditableWarning={editable}
                />
                <Divider />
              </Stack>
            </Fade>
          </Stack>
        </Container>
      </Box>
    );
  }
);

export { ImageCentered };
