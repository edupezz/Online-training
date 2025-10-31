import { StackProps, Stack, Box } from "@mui/material";
import { StatusEnum } from "../../models/Status";

interface StatusTagProps extends StackProps {
  status: StatusEnum;
  showLabel?: boolean;
};

const StatusTag = ({ status, alignItems, showLabel = true, ...rest }: StatusTagProps) => {
  const getStatusColor = () => {
    if (status === StatusEnum.active) return "#C2EBC0";
    if (status === StatusEnum.pending) return "#EBE7C0";
    if (status === StatusEnum.deactivated) return "#ED007B";
    return "#CDCDCD";
  };
  return (
    <Stack direction={"row"} alignItems={alignItems ?? "center"} {...rest}>
      <Box
        width={"0.875rem"}
        height={"0.875rem"}
        bgcolor={getStatusColor()}
        mr={"8px"}
        borderRadius="3px"
      />
      {showLabel && status}
    </Stack>
  );
};
export { StatusTag }
