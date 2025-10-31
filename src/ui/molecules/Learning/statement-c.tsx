import { ContentSections } from "@models/Course/ContentSections";
import { Box, Container, Divider } from "@mui/material";
import { Stack } from "@mui/system";
import { forwardRef } from "react";
import { TextPreFormatted } from "./TextPreFormatted";

type StatementCProps = {
  data: Partial<ContentSections.Statment["data"]>;
  editable?: boolean;
};
const StatementC = forwardRef<HTMLDivElement, StatementCProps>(
  ({ editable, data: { text, styles } }, ref) => {
    return (
      <Box
        p={{ xs: 2.5, sm: 2.5, md: 10 }}
        py={{ xs: 5, sm: 5, md: 10 }}
        bgcolor={styles?.background_color}
      >
        <Container>
          <Stack spacing={4}>
            <TextPreFormatted
              textAlign={"start"}
              sx={{
                fontSize: "2.5rem",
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
          </Stack>
        </Container>
      </Box>
    );
  }
);

export { StatementC };
