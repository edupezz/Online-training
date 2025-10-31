import { Box, BoxProps, Container, Typography } from "@mui/material";
import { Stack } from "@mui/system";

interface CourseHeaderPorps extends BoxProps {
  title: string;
  done: number;
  toDo: number;
  label?: string;
}
const CourseHeader = ({
  done,
  toDo,
  title,
  label,
  ...rest
}: CourseHeaderPorps) => {
  return (
    <Box
      component={"header"}
      display="flex"
      flexDirection={{ xs: "column", sm: "column", md: "row" }}
      width={"100%"}
      bgcolor="#fff"
      pt={{ xs: 0, sm: 0, md: 4 }}
      height={"fit-content"}
      justifyContent="start"
      {...rest}
    >
      <Container>
        <Stack direction={"column"} alignItems="start" spacing={1.25}>
          <Typography
            component={"h1"}
            fontSize={{ xs: "2rem", sm: "2rem", md: "4rem" }}
            fontWeight={700}
            lineHeight={{ xs: "2.5rem", sm: "2.5rem", md: "5rem" }}
          >
            {title}
          </Typography>
          <Typography
            fontSize={"1.5rem"}
            fontWeight={400}
            lineHeight={"2rem"}
            component={"h2"}
            color="#6473A9"
          >
            {done} out of {toDo} {label ?? "lessons"} done
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
};

export { CourseHeader };
