import { ContentSections } from "@models/Course/ContentSections";
import { TextPreFormatted } from "../TextPreFormatted";
import { Box, Container } from "@mui/system";
import { forwardRef } from "react";

type ParagraphProps = {
  editable?: boolean;
  data: Partial<ContentSections.Paragraph["data"]>;
};
const Paragraph = forwardRef<HTMLDivElement, ParagraphProps>(
  ({ editable, data: { text, styles } }: ParagraphProps, ref) => {
    return (
      <Box
        bgcolor={styles?.background_color}
        pt={styles?.padding_top ? `${styles.padding_top}px` : 2}
        pb={styles?.padding_bottom ? `${styles.padding_bottom}px` : 2}
      >
        <Container>
          <TextPreFormatted
            className="keyrus-paragraph"
            contentEditable={editable}
            suppressContentEditableWarning={editable}
            ref={ref}
            sx={{
              "&.MuiContainer-root": {
                px: 0,
              },
              textAlign: styles?.alignment ?? "start",
              "ol>li::marker": { position: "relative" },
              width: "100%",
              m: 0,
              wordBreak: "break-word",
            }}
            dangerouslySetInnerHTML={{ __html: text ?? "" }}
          />
        </Container>
      </Box>
    );
  }
);

export { Paragraph };
