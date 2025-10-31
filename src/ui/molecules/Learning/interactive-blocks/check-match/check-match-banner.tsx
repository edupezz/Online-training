import { ContentSections } from "@models/Course/ContentSections";
import { Box, Button, Divider, Paper, Slide } from "@mui/material";
import { Stack } from "@mui/system";
import { Title } from "@ui/atoms/Title";
import { TextPreFormatted } from "../../TextPreFormatted";

interface CheckMatchBanner {
  banner: ContentSections.CheckMatchBanner;
  onStart: () => void;
}
const CheckMatchBanner = ({ banner, onStart }: CheckMatchBanner) => {
  return (
    <Slide direction="left" in={true}>
      <Paper
        elevation={4}
        sx={{ mb: 4, p: 4, py: 8, maxWidth: "800px", mx: "auto" }}
        component="section"
      >
        <Title>{banner.title}</Title>
        <Stack spacing={2} mt={1}>
          <Divider />
          <TextPreFormatted
            dangerouslySetInnerHTML={{ __html: banner.description ?? "" }}
          />
          <Box pt={8} display={"flex"} justifyContent="end">
            <Button
              variant="contained"
              sx={{
                width: "200px",
                py: 1,
                fontSize: "1.2rem",
                borderRadius: 100,
              }}
              onClick={onStart}
            >
              Start
            </Button>
          </Box>
        </Stack>
      </Paper>
    </Slide>
  );
};

export { CheckMatchBanner };
