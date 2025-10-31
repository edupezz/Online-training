import { ContentSections } from "@models/Course/ContentSections";
import { Box, Container, Typography } from "@mui/material";
import { Stack } from "@mui/system";
import { TextPreFormatted } from "./TextPreFormatted";
import { useRefRegisterFn } from "@lib/content-editor/hooks/useRefRegister";

interface TextOnImageProps {
  editable: boolean;
  data: Partial<ContentSections.TextOnImage["data"]>;
  register: useRefRegisterFn<Partial<ContentSections.TextOnImage["data"]>>;
}
const TextOnImage = ({
  editable,
  register,
  data: {
    background_image,
    image_opacity,
    image_opacity_color,
    text,
    styles,
    media,
  },
}: TextOnImageProps) => {
  return (
    <Box
      p={{ xs: 2.5, sm: 2.5, md: 10 }}
      bgcolor={image_opacity_color ?? styles?.background_color}
      sx={{
        position: "relative",
        isolation: "isolate",
      }}
      pt={styles?.padding_top ? `${styles.padding_top}px` : 10}
      pb={styles?.padding_bottom ? `${styles.padding_bottom}px` : 10}
    >
      <Box
        component={"img"}
        src={
          media?.id
            ? `${import.meta.env.VITE_API_MEDIA}/media/${media.id}/view`
            : background_image
        }
        sx={{
          width: "100%",
          height: "100%",
          position: "absolute",
          objectFit: "cover",
          inset: 0,
          zindex: "1",
          opacity: image_opacity !== undefined ? image_opacity / 100 : 1,
        }}
      />

      <Container
        sx={{
          zindex: "3",
        }}
      >
        <Stack
          spacing={4}
          justifyContent="center"
          alignItems={"start"}
          textAlign={"start"}
        >
          <Box
            bgcolor={styles?.color ?? "#fff"}
            height={"0.4rem"}
            width={{ xs: "6rem", sm: "6rem", md: "8rem" }}
            aria-hidden="true"
            position={"relative"}
          />

          <TextPreFormatted
            color={styles?.color ?? "#fff"}
            contentEditable={editable}
            suppressContentEditableWarning={editable}
            dangerouslySetInnerHTML={{ __html: text ?? "" }}
            position={"relative"}
            maxWidth="50%"
            sx={{
              p: {
                fontSize: "2rem",
              },
            }}
            ref={register && register("text")}
          />
        </Stack>
      </Container>
    </Box>
  );
};

export { TextOnImage };
