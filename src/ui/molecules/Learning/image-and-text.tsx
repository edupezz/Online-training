import { ContentSections } from "@models/Course/ContentSections";
import { Box, Container, Typography } from "@mui/material";
import { Stack } from "@mui/system";
import { TextPreFormatted } from "./TextPreFormatted";
import { useRefRegisterFn } from "@lib/content-editor/hooks/useRefRegister";

type ImageAndTextProps = {
  editable?: boolean;
  data: Partial<ContentSections.ImageAndText["data"]>;
  register: useRefRegisterFn<Partial<ContentSections.ImageAndText["data"]>>;
};
const ImageAndText = ({
  editable,
  register,
  data: { caption, image_url, image_position, image_size, text, styles, media },
}: ImageAndTextProps) => {
  return (
    <Box
      bgcolor={styles?.background_color}
      pt={styles?.padding_top ? `${styles.padding_top}px` : 4}
      pb={styles?.padding_bottom ? `${styles.padding_bottom}px` : 4}
    >
      <Container>
        <Box
          display={"flex"}
          flexDirection={{
            sx: "column",
            sm: "column",
            md:
              image_position === "left"
                ? "row"
                : image_position === "center"
                ? "column"
                : "row-reverse",
          }}
          flexWrap={"wrap"}
          justifyContent={"center"}
          alignItems="center"
          gap={4}
        >
          <Stack
            component={"figure"}
            spacing={2.5}
            width={`${image_size ?? 50}%`}
            minWidth={{
              xs: "100%",
              sm: "100%",
              md: `${image_size ?? 50}%`,
            }}
            position={"relative"}
            alignItems="center"
            sx={
              (caption && {
                ":hover": {
                  ">img": {
                    opacity: 0.4,
                    filter: "blur(2.5px)",
                  },
                  "&>figcaption": {
                    opacity: 1,
                    pointerEvents: "auto",
                  },
                },
              }) ||
              {}
            }
          >
            <Box
              component={"img"}
              maxWidth="100%"
              width={"fit-content"}
              src={
                media?.id
                  ? `${import.meta.env.VITE_API_MEDIA}/media/${media.id}/view`
                  : image_url
              }
              sx={{ objectFit: "cover", transition: "opacity .4s ease-out" }}
            />
            {caption && (
              <Typography
                component={"figcaption"}
                sx={{
                  position: "absolute",
                  opacity: 0,
                  pointerEvents: "none",
                  transition: "all .4s ease-in-out",
                }}
                fontSize={{ xs: "1.25rem", sm: "1.25rem", md: "1.5rem" }}
                fontWeight={400}
                color="#fff"
                p={4}
                lineHeight={"2rem"}
                contentEditable={editable}
                suppressContentEditableWarning={editable}
                dangerouslySetInnerHTML={{ __html: caption ?? "" }}
                ref={register && register("caption")}
              />
            )}
          </Stack>
          <TextPreFormatted
            sx={{
              mt: { xs: "1.4rem", sm: "1.4rem", md: ".4rem" },
              flex: "1",
              minWidth: {
                xs: "100%",
                sm: "100%",
                md: `30%`,
              },
            }}
            contentEditable={editable}
            suppressContentEditableWarning={editable}
            dangerouslySetInnerHTML={{ __html: text ?? "" }}
            ref={register && register("text")}
          />
        </Box>
      </Container>
    </Box>
  );
};

export { ImageAndText };
