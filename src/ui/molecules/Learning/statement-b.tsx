import { ContentSections } from "@models/Course/ContentSections";
import { Box, Container, Divider } from "@mui/material";
import { Stack } from "@mui/system";
import { TextPreFormatted } from "./TextPreFormatted";
import { forwardRef } from "react";

type StatementBProps = {
  data: Partial<ContentSections.Statment["data"]>;
  editable?: boolean;
};
const StatementB = forwardRef<HTMLDivElement, StatementBProps>(
  ({ editable, data: { text, styles } }: StatementBProps, ref) => {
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
                width: "30%",
                maxWidth: "300px",
                minWidth: "200px",
                mx: "auto",
                height: "1.25rem",
                borderBottomWidth: "7px",
                borderColor: "#72CFCF",
              }}
            />
            <TextPreFormatted
              textAlign={"center"}
              sx={{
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
          </Stack>
        </Container>
      </Box>
    );
  }
);

export { StatementB };
