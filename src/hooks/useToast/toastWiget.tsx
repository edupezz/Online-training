import { AlertProps, Stack, Typography } from "@mui/material";
import { ToastContentProps, TypeOptions } from "react-toastify";

interface ToastWiget extends ToastContentProps<any>, AlertProps {
  title?: string;
  message?: string;
  type: TypeOptions;
}

const ToastWiget = ({ message, title }: ToastWiget) => {
  return (
    <Stack px={2} py={0.5}>
      {title && (
        <Typography color={"#fff"} fontWeight={600}>
          {title}
        </Typography>
      )}
      <Typography color={"#fff"}>{message}</Typography>
    </Stack>
  );
};

export default ToastWiget;
