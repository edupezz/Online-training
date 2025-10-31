import { ContentSections } from "@models/Course/ContentSections";
import { Container, Stack, Typography } from "@mui/material";
import { Box } from "@mui/system";
import { forwardRef } from "react";

interface HeadingProps {
  editable: boolean;
  data: Partial<ContentSections.Heading["data"]>;
}
export type HeadingRef = HTMLHeadingElement | null;
const Heading = forwardRef<HeadingRef, HeadingProps>(
  ({ editable, data: { heading, styles, level } }, ref) => {
    return (
      <Box
        bgcolor={styles?.background_color}
        pt={styles?.padding_top ? `${styles?.padding_top}px` : ""}
        pb={styles?.padding_bottom ? `${styles?.padding_bottom}px` : ""}
      >
        <Container>
          <Stack spacing={2}>
            <Typography
              component={level ?? "h1"}
              fontSize={{ xs: "1.5rem", sm: "1.5rem", md: "2.5rem" }}
              fontWeight={700}
              lineHeight={{ xs: "2.125rem", sm: "2.125rem", md: "3.5rem" }}
              contentEditable={editable}
              suppressContentEditableWarning={editable}
              ref={ref}
              textAlign={styles?.alignment ?? "left"}
              dangerouslySetInnerHTML={{ __html: heading ?? "" }}
            />
          </Stack>
        </Container>
      </Box>
    );
  }
);

export { Heading };
