import { ContentSections } from "@models/Course/ContentSections";
import { Avatar, Box, Container, Typography } from "@mui/material";
import { Stack } from "@mui/system";
import { QuoteIcon } from "@ui/icons/QuoteIcon";
import { TextPreFormatted } from "./TextPreFormatted";
import { useRefRegisterFn } from "@lib/content-editor/hooks/useRefRegister";

type QuoteProps = {
  editable: boolean;
  data: Partial<ContentSections.Quote["data"]>;
  register: useRefRegisterFn<Partial<ContentSections.Quote["data"]>>;
};
const Quote = ({
  editable,
  data: { avatar, name, quote, styles, media },
  register,
}: QuoteProps) => {
  return (
    <Box
      px={{ xs: 2.5, sm: 2.5, md: 10 }}
      bgcolor={styles?.background_color}
      pt={styles?.padding_top ? `${styles.padding_top}px` : 10}
      pb={styles?.padding_bottom ? `${styles.padding_bottom}px` : 10}
    >
      <Container>
        <Stack
          spacing={4}
          direction={{ md: "row" }}
          justifyContent="center"
          alignItems={{ xs: "center", sm: "center", md: "center" }}
          textAlign={{ xs: "center", sm: "center", md: "start" }}
        >
          {avatar && (
            <Avatar
              src={
                media
                  ? `${import.meta.env.VITE_API_MEDIA}/media/${media.id!}/view`
                  : avatar
              }
              sx={{
                width: { xs: "80px", sm: "80px", md: "186px" },
                height: { xs: "80px", sm: "80px", md: "186px" },
              }}
            />
          )}

          <Stack flex={4}>
            <Typography
              component={"blockquote"}
              fontFamily="Times New Roman"
              position={"relative"}
              sx={{
                isolation: "isolate",
              }}
            >
              <QuoteIcon
                sx={{
                  display: "inline-block",
                  position: "absolute",
                  zIndex: -1,
                  color: "rgba(0 0 0 / 5%)",
                  fontSize: { xs: "150px", sm: "150px", md: "150px" },
                  translate: {
                    xs: "-5% -10%",
                    sm: "-5% -10%",
                    md: "-40% -25%",
                  },
                  top: 0,
                  left: 0,
                }}
              />
              <TextPreFormatted
                dangerouslySetInnerHTML={{ __html: quote ?? "" }}
                suppressContentEditableWarning={editable}
                contentEditable={editable}
                ref={register && register("quote")}
              />
            </Typography>
            {name && (
              <Typography
                color={"#000"}
                fontSize={{ xs: "1.25rem", sm: "1.25rem", md: "1.5rem" }}
                fontWeight="2.5rem"
                component="span"
                sx={{
                  "::before": { content: "'- '" },
                  display: "inline-block",
                }}
              >
                {name}
              </Typography>
            )}
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
};

export { Quote };
