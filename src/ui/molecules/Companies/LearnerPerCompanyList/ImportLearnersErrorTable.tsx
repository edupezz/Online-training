import { Add, ArrowLeft } from "@mui/icons-material";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Container,
  Paper,
  Typography,
} from "@mui/material";
import { Stack } from "@mui/system";
import { DateFormatter } from "@utils/dateFormatter";
import { ButtonOutlined } from "@ui/atoms/ButtonOulinent";
import { PageHeader } from "@ui/atoms/PageHeader";
import { StatusTag } from "@ui/atoms/StatusTag";
import { TableDefault } from "@ui/atoms/Table";

const ImportLearnersErrorTable = () => {
  return (
    <Box>
      <PageHeader
        title="Dollar General"
        subTitle="Importing CSV"
        titleIcon={<ArrowLeft fontSize="large" />}
      />
      <Stack>
        <Container>
          <Paper sx={{ p: "35px", mt: "45px" }} elevation={0}>
            <Stack spacing={4}>
              <Alert
                icon={false}
                severity="warning"
                sx={{
                  px: 4,
                  py: 3,
                  background: "#F8ECCB",
                  color: "#79683A",
                  fontSize: "1.125rem",
                  borderRadius: 4,
                }}
              >
                These learners is set with a different language from the course,
                please check on that and try again.
              </Alert>
              {/* <TableDefault
                data={LearnersMockError}
                headers={[
                  { lable: "Name", key: "name" },
                  { lable: "Title", key: "role" },
                  { lable: "Email", key: "email" },
                  { lable: "Conflict", key: "conflict" },
                  { lable: "Started journey", key: "started_journey" },
                ]}
                customTableCells={{
                  name: ({ name, id }) => (
                    <Stack direction={"row"} alignItems="center" spacing={2}>
                      <Avatar
                        src={`https://avatars.dicebear.com/api/micah/${id}.svg`}
                      />
                      <Typography
                        fontFamily={"Montserrat"}
                        fontWeight={500}
                        color="#000"
                      >
                        {name}
                      </Typography>
                    </Stack>
                  ),
                  conflict: ({ conflict }) => (
                    <Box
                      sx={{
                        px: 2,
                        py: 1.25,
                        fontSize: "1.1875rem",
                        border: "1px solid #CDCDCD",
                        borderRadius: 1,
                      }}
                    >
                      {conflict}
                    </Box>
                  ),
                  started_journey: ({ started_journey }) =>
                    DateFormatter.short(new Date(started_journey)),
                  status: ({ status }) => <StatusTag status={status} />,
                }}
              /> */}
              <Stack
                direction={"row"}
                justifyContent="center"
                spacing={2}
                display={"flex"}
                alignItems={"center"}
              >
                <Button
                  variant="contained"
                  color="secondary"
                  disableElevation
                  sx={{
                    px: 4,
                    py: 2,
                    fontSize: "1.1875rem",
                  }}
                >
                  Cancel
                </Button>
                <ButtonOutlined
                  sx={{
                    px: 4,
                    py: 2,
                    fontWeight: 600,
                    fontSize: "1.1875rem",
                  }}
                >
                  Export list
                </ButtonOutlined>
                <ButtonOutlined
                  sx={{
                    px: 4,
                    py: 2,
                    fontWeight: 600,
                    fontSize: "1.1875rem",
                  }}
                >
                  Import CSV file
                </ButtonOutlined>
              </Stack>
            </Stack>
          </Paper>

          <Box display={"flex"} justifyContent="center" mt={4} mb={4}></Box>
        </Container>
      </Stack>
    </Box>
  );
};

export { ImportLearnersErrorTable };
