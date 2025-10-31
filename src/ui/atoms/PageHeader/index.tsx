import { ArrowLeft } from "@mui/icons-material";
import { Box, BoxProps, IconButton, Stack, Typography } from "@mui/material";
import { ReactNode, useCallback } from "react";
import { useLocation, useMatches, useNavigate } from "react-router-dom";

interface PageHeaderPorps extends BoxProps {
  title: string;
  subTitle?: any;
  subTitleComponent?: ReactNode;
  titleIcon?: ReactNode;
  ActionComponent?: ReactNode;
}

const BackButton = () => {
  const navigate = useNavigate();
  const handlerGoBackPage = useCallback(() => {
    navigate(-1);
  }, []);
  return (
    <IconButton onClick={handlerGoBackPage} sx={{ color: "#000", p: 0, m: 0 }}>
      <ArrowLeft fontSize="large" />
    </IconButton>
  );
};

const PageHeader = ({
  title,
  subTitle,
  titleIcon,
  subTitleComponent,
  ActionComponent,
  p,
  ...rest
}: PageHeaderPorps) => {
  const location = useLocation();
  const isSubpage = location.pathname.split("/").length > 2;
  return (
    <Box bgcolor="#ffff" p={p ?? "30px"} {...rest}>
      <Box display={"flex"} justifyContent="start">
        <Stack direction={"row"} alignItems="center" spacing={"10px"}>
          {isSubpage && <BackButton />}
          <Typography
            component={"h1"}
            fontSize={" 2.0625rem"}
            fontWeight={700}
            lineHeight={"2.5rem"}
          >
            {title}
          </Typography>
        </Stack>
        <Box justifySelf={"end"} ml="auto">
          {ActionComponent}
        </Box>
      </Box>
      {subTitle && (
        <Typography
          fontSize={"1.4375rem"}
          fontWeight={400}
          lineHeight={"1.75rem"}
          component={"h2"}
          mt={"1.0625rem"}
          variant="h2"
          color="text.secondary"
        >
          {subTitle}
        </Typography>
      )}
      {subTitleComponent}
    </Box>
  );
};

export { PageHeader };
