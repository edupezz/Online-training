import { Container, Stack, Typography } from "@mui/material";
import { ContentSections } from "@models/Course/ContentSections";
import { TextPreFormatted } from "./TextPreFormatted";
import { Box } from "@mui/system";
import { useRefRegisterFn } from "@lib/content-editor/hooks/useRefRegister";

type ParagraphWithHeadingProps = {
  data: Partial<ContentSections.ParagraphWithHeading["data"]>;
  editable: boolean;
  register: useRefRegisterFn<
    Partial<ContentSections.ParagraphWithHeading["data"]>
  >;
};

const ParagraphWithHeading = ({
  data: { heading, text, styles, level },
  editable,
  register,
}: ParagraphWithHeadingProps) => {
  return (
    <Box py={4} bgcolor={styles?.background_color}>
      <Container>
        <Stack spacing={2} mx="auto">
          <Typography
            component={level ?? "h2"}
            fontSize={{ xs: "1.5rem", sm: "1.5rem", md: "2.5rem" }}
            fontWeight={700}
            lineHeight={{ xs: "2.125rem", sm: "2.125rem", md: "3.5rem" }}
            dangerouslySetInnerHTML={{ __html: heading ?? "" }}
            contentEditable={editable}
            suppressContentEditableWarning={editable}
            ref={register && register("heading", { contentType: "text" })}
          />

          <TextPreFormatted
            component={"article"}
            sx={{
              "&.MuiContainer-root": {
                px: 0,
              },
              width: "100%",
              m: 0,
              wordBreak: "break-word",
            }}
            dangerouslySetInnerHTML={{ __html: text ?? "" }}
            contentEditable={editable}
            suppressContentEditableWarning={editable}
            ref={register && register("text", { contentType: "html" })}
          />
        </Stack>
      </Container>
    </Box>
  );
};

export { ParagraphWithHeading };
