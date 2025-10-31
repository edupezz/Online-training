import { useRefRegisterFn } from "@lib/content-editor/hooks/useRefRegister";
import { ContentSections } from "@models/Course/ContentSections";
import { Avatar, Box, Container, Typography } from "@mui/material";
import { Stack } from "@mui/system";

type QuoteWithBackgroundImageProps = {
  editable?: boolean;
  data: Partial<ContentSections.QuoteWithImage["data"]>;
  register: useRefRegisterFn<Partial<ContentSections.QuoteWithImage["data"]>>;
};

const svgQuote = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 44 44"><path d="M0 26.148C0 21.8413 1.55443 17.6933 4.66329 13.704C7.81593 9.71467 11.3189 6.81333 15.1721 5L16.42 7.72C13.3549 9.53333 10.7277 11.8 8.53841 14.52C6.39286 17.1947 5.32009 19.9147 5.32009 22.68C5.32009 23.224 5.47334 23.632 5.77985 23.904C6.13014 24.176 6.56801 24.312 7.09345 24.312C9.93958 23.9947 11.4721 23.836 11.6911 23.836C13.136 23.836 14.6904 24.38 16.3543 25.468C18.062 26.556 18.9159 28.4147 18.9159 31.044C18.9159 33.2653 18.2153 35.1467 16.8141 36.688C15.4129 38.2293 13.4206 39 10.8372 39C7.81593 39 5.25441 37.7987 3.15264 35.396C1.05088 32.948 0 29.8653 0 26.148ZM25.0841 26.692C25.0841 21.8413 26.6605 17.4667 29.8131 13.568C33.0095 9.624 36.4906 6.768 40.2562 5L41.5042 7.72C38.4391 9.53333 35.8119 11.7773 33.6225 14.452C31.477 17.0813 30.4042 19.7787 30.4042 22.544C30.4042 23.0427 30.5356 23.4733 30.7983 23.836C31.061 24.1533 31.5208 24.312 32.1776 24.312C34.9799 23.9947 36.5125 23.836 36.7752 23.836C38.3953 23.836 39.9935 24.448 41.5698 25.672C43.1899 26.8507 44 28.6187 44 30.976C44 32.8347 43.3651 34.648 42.0953 36.416C40.8692 38.1387 38.7894 39 35.8557 39C32.703 39 30.1196 37.7533 28.1054 35.26C26.0912 32.7213 25.0841 29.8653 25.0841 26.692Z" fill="white" /> </svg>`

const QuoteWithBackgroundImage = ({
  editable,
  data: {
    name,
    quote,
    avatar,
    background_image,
    avatar_media,
    background_media,
    styles,
  },
  register,
}: QuoteWithBackgroundImageProps) => {
  return (
    <Box
      p={{ xs: 2.5, sm: 2.5, md: 10 }}
      py={{ xs: 5, sm: 5, md: 10 }}
      sx={{
        backgroundImage: `url(${
          background_media
            ? `${
                import.meta.env.VITE_API_MEDIA
              }/media/${background_media.id!}/view`
            : background_image
        })`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundColor: "rgb(0 0 0 / 60%)",
        backgroundBlendMode: "darken",
        backgroundRepeat: "no-repeat",
        boxSizing: "border-box",
      }}
    >
      <Container>
        <Stack
          spacing={4}
          justifyContent="center"
          alignItems={{ xs: "center", sm: "center", md: "start" }}
          textAlign={{ xs: "center", sm: "center", md: "start" }}
        >
          <Avatar
            src={
              avatar_media
                ? `${
                    import.meta.env.VITE_API_MEDIA
                  }/media/${avatar_media.id!}/view`
                : avatar
            }
            sx={{ height: "80px", width: "80px" }}
          />

          <Typography
            component={"blockquote"}
            color={styles?.color ?? "#fff"}
            fontSize={{ xs: "1.5rem", md: "2.75rem" }}
            fontWeight={{ xs: "2.125rem", sm: "2.125rem", md: "3.375rem" }}
            position={"relative"}
            display="flex"
            width="100%"
          >
            <Box
              component="p"
              sx={{
                "::before": {
                  backgroundImage: `url('data:image/svg+xml;utf8, ${svgQuote}')`,
                  display: 'inline-block',
                  width: "3rem",
                  height: "3rem",
                  marginRight: "0.75rem",
                  content: "''"
                },
                "::after": {
                  backgroundImage: `url('data:image/svg+xml;utf8, ${svgQuote}')`,
                  display: 'inline-block',
                  width: "3rem",
                  height: "3rem",
                  marginLeft: "0.75rem",
                  transform: "rotate(180deg)",
                  content: "''"
                },
              }}
              dangerouslySetInnerHTML={{ __html: quote ?? ''}}
              contentEditable={editable}
              suppressContentEditableWarning={editable}
              ref={register && register("quote")}
            />
          </Typography>
          <Typography
            color={styles?.color ?? "#fff"}
            fontSize={{ xs: "1.25rem", sm: "1.25rem", md: "1.5rem" }}
            fontWeight="2.5rem"
            component="span"
            sx={{ "::before": { content: "'- '" }, display: "inline-block" }}
          >
            {name}
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
};

export { QuoteWithBackgroundImage };
