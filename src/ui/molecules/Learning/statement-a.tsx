import { ContentSections } from "@models/Course/ContentSections";
import { Box, Container, Divider } from "@mui/material";
import { Stack } from "@mui/system";
import { TextPreFormatted } from "./TextPreFormatted";
import { forwardRef } from "react";

type StatementAProps = {
  data: Partial<ContentSections.Statment["data"]>;
  editable?: boolean;
};
const StatementA = forwardRef<HTMLDivElement, StatementAProps>(
  ({ editable, data: { text, styles } }: StatementAProps, ref) => {
    return (
      <Box
        p={{ xs: 2.5, sm: 2.5, md: 10 }}
        py={{ xs: 5, sm: 5, md: 10 }}
        bgcolor={styles?.background_color}
      >
        <Container>
          <Stack spacing={4}>
            <Divider
              sx={{
                minWidth: "100%",
                mx: "auto",
                height: "1.25rem",
                borderBottomWidth: "2px",
                borderColor: "#B8C4BB",
              }}
              flexItem
            />
            <TextPreFormatted
              textAlign={"center"}
              sx={{
                fontFamily: "Times New Roman,serif",
                fontSize: "1.8rem",
                lineHeight: "3.5rem",
                ">p": {
                  fontWeight: "400",
                  "&>strong": {
                    fontWeight: "600",
                  },
                },
              }}
              component={"div"}
              dangerouslySetInnerHTML={{ __html: text ?? "" }}
              contentEditable={editable}
              suppressContentEditableWarning={editable}
              ref={ref}
            />
            <Divider
              sx={{
                minWidth: "100%",
                mx: "auto",
                height: "1.25rem",
                borderBottomWidth: "2px",
                borderColor: "#B8C4BB",
              }}
              flexItem
            />
          </Stack>
        </Container>
      </Box>
    );
  }
);

export { StatementA };
