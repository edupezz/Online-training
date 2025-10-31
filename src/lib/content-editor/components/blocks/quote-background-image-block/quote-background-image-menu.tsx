import { Avatar, Box, Button, Divider, Stack, Typography } from "@mui/material";
import { Container } from "@mui/system";
import { LoadingBox } from "@ui/atoms/LoadingBox";
import { ColorInput } from "../../color-input-debounced";
import { useBlockMenu } from "@lib/content-editor/hooks/useBlockMenu";
import { TitleInput } from "../../title-input";

const QuoteBackgroundImage = ({ id }: { id: string }) => {
  const {
    data,
    handlerChangeStyleField,
    handlerSelectImage,
    handlerChangeField,
  } = useBlockMenu<"quote-background-image">({ id });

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

          <TitleInput
            label="Name"
            title={data?.name as string}
            onChange={handlerChangeField("name")}
            placeholder="Person Name"
            inputWrapperStyles={{
              border: `1px solid #495A8B`,
              p: 1,
              borderRadius: "10px",
            }}
          />
          <Divider
            sx={{
              borderColor: (theme) => theme.palette.editor.dark,
              width: "100%",
            }}
          />
          <Stack spacing={2}>
            <Typography color={(theme) => theme.palette.editor_text.main}>
              {"Avatar"}
            </Typography>
            <Stack direction={"row"} spacing={2} alignItems="center">
              <Avatar
                variant="square"
                sx={{ width: 150, height: 100 }}
                src={
                  data.avatar_media?.id
                    ? `${import.meta.env.VITE_API_MEDIA}/media/${
                        data.avatar_media?.id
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
                {data.avatar_media?.file_name ?? "random image"}
              </Typography>

              <Button
                variant="text"
                sx={{ color: "#72CFCF", px: 1, py: 1 }}
                onClick={handlerSelectImage("avatar_media")}
              >
                {data?.avatar_media ? "Replace" : "Image"}
              </Button>
            </Stack>
          </Stack>
          <Divider
            sx={{
              borderColor: (theme) => theme.palette.editor.dark,
              width: "100%",
            }}
          />
          <Stack spacing={2}>
            <Typography color={(theme) => theme.palette.editor_text.main}>
              {"Background"}
            </Typography>
            <Stack direction={"row"} spacing={2} alignItems="center">
              <Avatar
                variant="square"
                sx={{ width: 150, height: 100 }}
                src={
                  data.background_media?.id
                    ? `${import.meta.env.VITE_API_MEDIA}/media/${
                        data.background_media.id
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
                {data.background_media?.file_name ?? "random image"}
              </Typography>

              <Button
                variant="text"
                sx={{ color: "#72CFCF", px: 1, py: 1 }}
                onClick={handlerSelectImage("background_media")}
              >
                {data.background_media ? "Replace" : "Image"}
              </Button>
            </Stack>
          </Stack>
          <Divider sx={{ borderColor: "#495A8B" }} />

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

export default QuoteBackgroundImage;
