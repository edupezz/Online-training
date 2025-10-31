import { ContentSections } from "@models/Course/ContentSections";
import { Box } from "@mui/system";

type DividerBlockProps = {
  data: Partial<ContentSections.DividerBlock["data"]>;
};
const DividerBlock = ({ data }: DividerBlockProps) => {
  const height = data?.thickness ? `${data?.thickness}px` : "4px";
  const color = data?.styles?.color ?? "#000";

  return (
    <Box py={2}>
      <Box
        display={"flex"}
        justifyContent={"center"}
        flexDirection={"row"}
        alignItems={"center"}
        width={"100%"}
        overflow={"hidden"}
        borderRadius={100}
        pt={data?.styles?.padding_top ? `${data?.styles?.padding_top}px` : ""}
        pb={
          data?.styles?.padding_bottom
            ? `${data?.styles?.padding_bottom}px`
            : ""
        }
        sx={{
          ":after": {
            display: "block",
            content: "''",
            width: "100%",
            height,
            flex: 1,
            bgcolor: color,
          },
          ":before": {
            display: "block",
            content: "''",
            flex: 1,
            width: "100%",
            height,
            bgcolor: color,
          },
          span: {
            padding: 2,
            color,
          },
        }}
      >
        {!data.disabledLabel && <span>{data.label}</span>}
      </Box>
    </Box>
  );
};

export { DividerBlock };
