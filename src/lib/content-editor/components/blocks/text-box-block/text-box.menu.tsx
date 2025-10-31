import { Box, Divider, Stack, Typography } from "@mui/material";
import { Container } from "@mui/system";
import { LoadingBox } from "@ui/atoms/LoadingBox";
import { ColorInput } from "../../color-input-debounced";
import { useBlockMenu } from "@lib/content-editor/hooks/useBlockMenu";
import { TitleInput } from "../../title-input";

const TextBoxMenu = ({ id }: { id: string }) => {
  const { data, preparedUpdateByKey } = useBlockMenu<"text-box">({ id });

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
          <Typography color={"#fff"} fontWeight={800}>
            Edit Text Box
          </Typography>
          <Divider sx={{ borderColor: "#495A8B" }} />

          <Typography color={"#fff"} fontWeight={600}>
            Question
          </Typography>

          <TitleInput
            label="Header"
            title={data?.question?.header as string}
            onChange={preparedUpdateByKey("question.header")}
            placeholder="Question Header"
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
          <Typography color={"#fff"} fontWeight={600}>
            Button
          </Typography>

          <TitleInput
            label="Label"
            title={data?.button?.label as string}
            onChange={preparedUpdateByKey("button.label")}
            placeholder="Button Label"
            inputWrapperStyles={{
              border: `1px solid #495A8B`,
              p: 1,
              borderRadius: "10px",
            }}
          />

          <ColorInput
            label="Background Color"
            defaultValue={data.button?.background}
            onChange={preparedUpdateByKey("button.background")}
          />
          <ColorInput
            label="Text Color"
            defaultValue={data.button?.color}
            onChange={preparedUpdateByKey("button.color")}
          />
        </Stack>
      </Container>
    </Box>
  );
};

export default TextBoxMenu;
