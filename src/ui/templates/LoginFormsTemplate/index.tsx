import { Container, Stack, StackProps } from "@mui/material";
import { Box, SxProps } from "@mui/system";
import LogoKeirus from "@ui/atoms/LogoKeirus";
import { HTMLAttributes, ReactNode } from "react";
import { Image } from "./styles";

interface LoginFormsTemplateProps extends StackProps<"form"> {
  children: ReactNode | ReactNode[];
  stackProps?: StackProps;
}

const LoginFormsTemplate = ({
  children,
  onSubmit,
  stackProps,
  ...rest
}: LoginFormsTemplateProps) => {
  return (
    <Box
      sx={{
        backgroundColor: "#0B1435",
        color: "#fff",
        width: "100vw",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Container sx={{ width: "auto" }}>
        <LogoKeirus StyleClass={Image} />
      </Container>
      <Container>
        <Box
          bgcolor={"#fff"}
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            borderRadius: "10px",
            fontSize: "1.125rem",
            maxWidth: "420px",
          }}
          mx="auto"
          p={{ xs: 4, sm: 4, md: 8 }}
        >
          <Stack
            spacing={{ xs: 1, sm: 1, md: 2 }}
            alignItems="center"
            component={"form"}
            onSubmit={onSubmit}
            {...rest}
          >
            {children}
          </Stack>
        </Box>
      </Container>
    </Box>
  );
};

export { LoginFormsTemplate };
