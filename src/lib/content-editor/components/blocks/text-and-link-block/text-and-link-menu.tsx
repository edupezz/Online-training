import { Box, Divider, Stack, Typography } from "@mui/material";
import { Container } from "@mui/system";
import { LoadingBox } from "@ui/atoms/LoadingBox";
import { ColorInput } from "../../color-input-debounced";
import { useBlockMenu } from "@lib/content-editor/hooks/useBlockMenu";
import { TitleInput } from "../../title-input";

const TextAndLinkMenu = ({ id }: { id: string }) => {
  const { data, handlerChangeStyleField, handlerChangeField } =
    useBlockMenu<"text-and-link">({ id });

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
          <Typography color={"#fff"}>Edit Text and Link</Typography>
          <Divider sx={{ borderColor: "#495A8B" }} />

          <TitleInput
            label="Buttom Label"
            title={data?.label as string}
            onChange={handlerChangeField("label")}
            placeholder="Person Name"
            inputWrapperStyles={{
              border: `1px solid #495A8B`,
              p: 1,
              borderRadius: "10px",
            }}
          />

          <TitleInput
            label="Link "
            title={data?.link as string}
            onChange={handlerChangeField("link")}
            placeholder="Link "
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

          <ColorInput
            label="Background Color"
            defaultValue={data.styles?.background_color}
            onChange={handlerChangeStyleField("background_color")}
          />
          <ColorInput
            label="Text Color"
            defaultValue={data.styles?.color}
            onChange={handlerChangeStyleField("color")}
          />
          <Divider
            sx={{
              borderColor: (theme) => theme.palette.editor.dark,
              width: "100%",
            }}
          />
          <Typography color={"#fff"}>Button</Typography>
          <ColorInput
            label="Background Color"
            defaultValue={data.button_color}
            onChange={handlerChangeField("button_color")}
          />
          <ColorInput
            label="Text Color"
            defaultValue={data.button_text_color}
            onChange={handlerChangeField("button_text_color")}
          />
        </Stack>
      </Container>
    </Box>
  );
};

export default TextAndLinkMenu;
