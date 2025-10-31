import { Avatar, Box, Button, Divider, Stack, Typography } from "@mui/material";
import { Container } from "@mui/system";
import { LoadingBox } from "@ui/atoms/LoadingBox";
import { DebouncedSlider } from "@ui/atoms/debounced-slider";
import { ColorInput } from "../../color-input-debounced";
import { useBlockMenu } from "@lib/content-editor/hooks/useBlockMenu";

const TextOnImageMenu = ({ id }: { id: string }) => {
  const {
    data,
    handlerChangeField,
    handlerChangeStyleField,
    handlerSelectImage,
  } = useBlockMenu<"text-on-image">({ id });

  if (!data)
    return (
      <Box>
        <LoadingBox size={36} />
      </Box>
    );
  return (
    <Box width="500px">
      <Container>
        <Stack color={"#fff"} spacing={4} px={2}>
          <Typography color={"#fff"}>Edit image with text</Typography>
          <Divider sx={{ borderColor: "#495A8B" }} />

          <Stack spacing={2}>
            <Typography color={(theme) => theme.palette.editor_text.main}>
              {"Background"}
            </Typography>
            <Stack direction={"row"} spacing={2} alignItems="center">
              <Avatar
                variant="square"
                sx={{ width: 150, height: 100 }}
                src={
                  data.media?.id
                    ? `${import.meta.env.VITE_API_MEDIA}/media/${
                        data.media.id
                      }/view`
                    : data.background_image
                }
              />
              <Typography
                color={"#fff"}
                fontSize="0.6875rem"
                maxWidth={"25ch"}
                overflow="hidden"
                textOverflow={"ellipsis"}
              >
                {data.media?.file_name ?? "random image"}
              </Typography>

              <Button
                variant="text"
                sx={{ color: "#72CFCF", px: 1, py: 1 }}
                onClick={handlerSelectImage("media")}
              >
                {data?.media ? "Replace" : "Image"}
              </Button>
            </Stack>
          </Stack>
          <Divider sx={{ borderColor: "#495A8B" }} />

          <Stack spacing={2}>
            <Typography
              color={(theme) => theme.palette.editor_text.main}
              fontWeight={"600"}
            >
              {"Background Opacity"}
            </Typography>

            <DebouncedSlider
              color="secondary"
              step={5}
              aria-label="Image opacity Slider"
              valueLabelDisplay="auto"
              defaultValue={data.image_opacity}
              onChangeDebounced={handlerChangeField("image_opacity")}
            />
          </Stack>
          <Stack spacing={2}>
            <ColorInput
              label="Text Color"
              defaultValue={data.styles?.color}
              onChange={handlerChangeStyleField("color")}
            />
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
};

export default TextOnImageMenu;
