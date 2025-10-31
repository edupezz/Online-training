import { ContentSections } from "@models/Course/ContentSections";
import { Box, Container, Divider, Typography } from "@mui/material";
import { Stack } from "@mui/system";
import { ImageLazyFull, ImageLazyload } from "@ui/atoms/image-lazy";
import { forwardRef } from "react";

type ImageFullWithProps = {
  editable?: boolean;
  data: Partial<ContentSections.ImageFullWidth["data"]>;
};
const ImageFullWith = forwardRef<HTMLElement, ImageFullWithProps>(
  ({ editable, data: { caption, image_url, media, enableCaption } }, ref) => {
    return (
      <Stack component={"figure"} spacing={2.5} alignItems="center" py={4}>
        {editable ? (
          <ImageLazyload
            src={
              media
                ? `${import.meta.env.VITE_API_MEDIA}/media/${media.id}/view`
                : image_url
            }
            height="720px"
          />
        ) : (
          <ImageLazyFull
            src={
              media
                ? `${import.meta.env.VITE_API_MEDIA}/media/${media.id}/view`
                : image_url
            }
          />
        )}

        {caption && enableCaption !== false && (
          <Container component={"figcaption"}>
            <Typography
              fontSize={{ xs: "1rem", sm: "1rem", md: "1.125rem" }}
              fontWeight={400}
              color="#929292"
              lineHeight={{ xs: "1.25rem", sm: "1.25rem", md: "2rem" }}
              pb={2.5}
              ref={ref}
              dangerouslySetInnerHTML={{ __html: caption }}
              contentEditable={editable}
              suppressContentEditableWarning={editable}
            />

            <Divider />
          </Container>
        )}
      </Stack>
    );
  }
);

export { ImageFullWith };
