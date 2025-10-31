import { Box, Divider, Stack, Typography } from "@mui/material";
import { Container } from "@mui/system";
import { LoadingBox } from "@ui/atoms/LoadingBox";
import { ColorInput } from "../../color-input-debounced";
import { useBlockMenu } from "@lib/content-editor/hooks/useBlockMenu";
import { TitleInput } from "../../title-input";
import { EditorSwitch } from "../../editor-switch";

const DividerMenu = ({ id }: { id: string }) => {
  const { data, preparedUpdateByKey } = useBlockMenu<"divider-block">({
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
            Edit Divider
          </Typography>
          <Divider sx={{ borderColor: "#495A8B" }} />
          <EditorSwitch
            label="Hidde Label"
            checked={data.disabledLabel}
            onChange={preparedUpdateByKey("disabledLabel")}
          />
          <TitleInput
            label="Thickness"
            title={String(data?.thickness) as string}
            onChange={preparedUpdateByKey("thickness")}
            placeholder="Divider Thickness "
            inputWrapperStyles={{
              border: `1px solid #495A8B`,
              p: 1,
              borderRadius: "10px",
            }}
          />
          <TitleInput
            label="Label"
            title={data?.label as string}
            onChange={preparedUpdateByKey("label")}
            placeholder="Label"
            inputWrapperStyles={{
              border: `1px solid #495A8B`,
              p: 1,
              borderRadius: "10px",
            }}
          />

          <ColorInput
            label="Color"
            defaultValue={data.styles?.color}
            onChange={preparedUpdateByKey("styles.color")}
          />
        </Stack>
      </Container>
    </Box>
  );
};

export default DividerMenu;
