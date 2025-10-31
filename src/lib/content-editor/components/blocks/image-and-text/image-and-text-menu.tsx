import { useBlockMenu } from "@lib/content-editor/hooks/useBlockMenu";
import { Avatar, Box, Button, Divider, Stack, Typography } from "@mui/material";
import { Container } from "@mui/system";
import { LoadingBox } from "@ui/atoms/LoadingBox";
import { DebouncedSlider } from "@ui/atoms/debounced-slider";

const ImageAndTextMenu = ({ id }: { id: string }) => {
  const { data, handlerChangeField, handlerSelectImage } =
    useBlockMenu<"image-and-text">({ id });

  if (!data)
    return (
      <Box>
        <LoadingBox size={36} />
      </Box>
    );
  return (
    <Box width="500px">
      <Container>
        <Stack spacing={2} px={2}>
          <Typography color={(theme) => theme.palette.editor_text.main}>
            Edit image and text
          </Typography>
          <Divider sx={{ borderColor: "#495A8B" }} />
          <Stack spacing={2}>
            <Typography
              color={(theme) => theme.palette.editor_text.main}
              fontWeight={"600"}
            >
              {"Image"}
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
                    : data.image_url
                }
              />
              <Typography
                color={(theme) => theme.palette.editor_text.main}
                maxWidth={"25ch"}
                overflow="hidden"
                textOverflow={"ellipsis"}
              >
                {data.media?.file_name}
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
              {"Image Size"}
            </Typography>

            <DebouncedSlider
              color="secondary"
              step={5}
              aria-label="Image Size slider"
              valueLabelDisplay="auto"
              defaultValue={data.image_size}
              onChangeDebounced={handlerChangeField("image_size")}
            />
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
};

export default ImageAndTextMenu;
