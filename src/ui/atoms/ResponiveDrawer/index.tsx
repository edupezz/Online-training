import { Box, IconButton, SxProps } from "@mui/material";
import { ReactNode } from "react";

interface ResponiveDrawerProps {
  open: boolean;
  onClose: () => void;
  buttonCloseStyle?: SxProps;
  buttonIcon?: ReactNode;
  wrapperStyles?: SxProps;
  containerStyles?: SxProps;
  children?: ReactNode;
  width?: string | Partial<{ xs: string; sm: string; md: string; lg: string }>;
}
const ResponsiveDrawer = ({
  open,
  onClose,
  buttonCloseStyle,
  buttonIcon,
  wrapperStyles,
  containerStyles,
  width,
  children,
}: ResponiveDrawerProps) => {
  return (
    <Box
      component={"aside"}
      maxWidth={`min(100vw,${width})`}
      sx={{
        position: { xs: "absolute", sm: "absolute", md: "relative" },
        transition: "all .2s ease-in-out",
        height: "100%",
        zIndex: "100",
        ...wrapperStyles,
      }}
    >
      {open && (
        <IconButton
          onClick={onClose}
          sx={{
            position: "absolute",
            right: 5,
            zIndex: "10",
            top: 10,
            color: "#fff",
            ...buttonCloseStyle,
          }}
        >
          {buttonIcon}
        </IconButton>
      )}
      <Box
        component={"section"}
        width={open ? `min(100vw,${width ?? "100%"})` : "0px"}
        overflow="hidden"
        sx={{
          transition: "all .2s ease-in-out",
          ...containerStyles,
        }}
      >
        <Box width={`min(100vw,${width})`} minWidth={`min(100vw,${width})`}>
          {children}
        </Box>
      </Box>
    </Box>
  );
};

export { ResponsiveDrawer };
