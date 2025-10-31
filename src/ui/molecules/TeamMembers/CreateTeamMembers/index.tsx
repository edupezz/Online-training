import { useCallback } from "react";
import { Container } from "@mui/system";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Button, Paper, Stack } from "@mui/material";
import { Add } from "@mui/icons-material";

import { AdminUserServiceTypes } from "@models/services/AdminUserService";
import AdminUserService from "@services/API/AdminUserService";

import { PageHeader } from "@ui/atoms/PageHeader";
import { InputForm } from "@ui/atoms/InputForm";

import { yup } from "@helper/validator/yup";
import { useToast } from "@hooks/useToast";
import { useHandlerError } from "@utils/useHadlerError";
import { useNavigate } from "react-router-dom";

const schema = yup.object({
  email: yup.string().email().required(),
  first_name: yup.string().required(),
  last_name: yup.string().required(),
});

const TeamMembersCreateForm = () => {
  const navigate = useNavigate();
  const {
    register,
    formState: { errors, isSubmitting },
    handleSubmit,
  } = useForm<AdminUserServiceTypes.CreateInput>({
    resolver: yupResolver(schema),
  });
  const toast = useToast();
  const sendCreatMemberForm = useCallback(
    async (user: AdminUserServiceTypes.CreateInput) => {
      try {
        await AdminUserService.create(user);
        toast({
          title: "Sucess!",
          message: "Team Member created!",
          type: "success",
        });
        navigate("../");
      } catch (error) {
        useHandlerError(error, { title: "Team Member creation" });
      }
    },
    []
  );
  return (
    <Box
      sx={{
        height: "100vh",
        minHeight: "100%",
        justifyItems: "center",
        bgcolor: "#F6F6F9",
      }}
    >
      <PageHeader
        title="Add member"
        titleIcon={<Add fontSize="large" />}
        p="40px"
        mb={"68px"}
      />
      <Container>
        <Paper sx={{ maxWidth: "716px", borderRadius: "0.625em", mx: "auto" }}>
          <Stack
            component={"form"}
            px="80px"
            py={"58px"}
            onSubmit={handleSubmit(sendCreatMemberForm)}
            spacing={4}
          >
            <InputForm
              label="First name"
              error={errors}
              {...register("first_name")}
            />
            <InputForm
              label="Last name"
              error={errors}
              {...register("last_name")}
            />
            <InputForm label="Email" error={errors} {...register("email")} />

            <Button
              variant="contained"
              sx={{
                bgcolor: "#000",
                color: "#Fff",
                borderColor: "#000",
                fontSize: "1rem",
                lineHeight: "1.25rem",
                py: "22px",
                px: "23px",
                "&:hover": {
                  bgcolor: "#464646",
                  color: "#Fff",
                },
              }}
              disabled={isSubmitting}
              type="submit"
            >
              Create and send invite
            </Button>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
};

export { TeamMembersCreateForm };
