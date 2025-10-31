import { ContentSections } from "@models/Course/ContentSections";
import { Alert, Box, Stack } from "@mui/material";
import { Container } from "@mui/material";
import { TextPreFormatted } from "./TextPreFormatted";
import { forwardRef } from "react";
import { Error } from "@mui/icons-material";
import { useBlockContext } from "@lib/content-editor/hooks/useBlockContext/index";

type VideoProps = {
  editing?: boolean;
  data: Partial<ContentSections.Video["data"]>;
};
const Video = forwardRef<any, VideoProps>(
  ({ editing, data: { iframe, description } }, ref) => {
    const { register } = useBlockContext<"video">();
    return (
      <Box
        position={"relative"}
        display="flex"
        justifyItems={"center"}
        width="100%"
        py={4}
      >
        <Container>
          <Stack spacing={8}>
            {(iframe && (
              <Box
                position={"relative"}
                width={"100%"}
                height={"500px"}
                mx="auto"
                sx={{ ">iframe": { width: "100%", height: "100%" } }}
                dangerouslySetInnerHTML={{
                  __html: iframe!,
                }}
              />
            )) || (
              <Box
                position={"relative"}
                width={"100%"}
                height={"500px"}
                mx="auto"
              >
                <Alert
                  variant="outlined"
                  severity="error"
                  icon={<Error sx={{ fontSize: "2rem" }} />}
                  sx={{
                    fontSize: "2rem",
                    display: "flex",
                    alignItems: "center",
                    width: "100%",
                    height: "100%",
                    justifyContent: "center",
                  }}
                >
                  Invalid Iframe
                </Alert>
              </Box>
            )}
            {description && (
              <TextPreFormatted
                ref={register && register("description")}
                contentEditable={editing}
                suppressContentEditableWarning={editing}
                dangerouslySetInnerHTML={{ __html: description }}
              />
            )}
          </Stack>
          <script src="https://player.vimeo.com/api/player.js" />
        </Container>
      </Box>
    );
  }
);

export { Video };
