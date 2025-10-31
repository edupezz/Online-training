import { Box, Divider, Stack, Typography } from "@mui/material";
import { Container } from "@mui/system";
import { LoadingBox } from "@ui/atoms/LoadingBox";
import { ColorInput } from "../../color-input-debounced";
import { useBlockMenu } from "@lib/content-editor/hooks/useBlockMenu";
import { TitleInput } from "../../title-input";

const DividerContinue = ({ id }: { id: string }) => {
  const { data, preparedUpdateByKey } = useBlockMenu<"divider-continue">({
    id,
  });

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
            Edit Continue Button
          </Typography>
          <Divider sx={{ borderColor: "#495A8B" }} />

          <TitleInput
            label="Buttom Label"
            title={data?.button?.label as string}
            onChange={preparedUpdateByKey("button.label")}
            placeholder="Person Name"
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

export default DividerContinue;
