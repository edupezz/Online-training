import { useCallback, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";

import { AdminUserServiceTypes } from "@models/services/AdminUserService";
import AdminUserService from "@services/API/AdminUserService";

import { Box, Button, Paper, Stack } from "@mui/material";
import { LoadingBox } from "@ui/atoms/LoadingBox";
import { PageHeader } from "@ui/atoms/PageHeader";
import { InputForm } from "@ui/atoms/InputForm";
import { Add } from "@mui/icons-material";
import { Container } from "@mui/system";

import { useHandlerError } from "@utils/useHadlerError";
import { yup } from "@helper/validator/yup";
import { useToast } from "@hooks/useToast";
import { useOnce } from "@hooks/useOnce";

const schema = yup.object({
  email: yup.string().email(),
  first_name: yup.string(),
  last_name: yup.string(),
});

const TeamMembersEditForm = () => {
  const navigate = useNavigate();
  const {id} = useParams();
  const {
    register,
    formState: { errors, isSubmitting },
    handleSubmit,
    reset
  } = useForm<AdminUserServiceTypes.CreateInput>({
    resolver: yupResolver(schema),
  });

  const toast = useToast();
  const sendCreatMemberForm = useCallback(
    async (user: AdminUserServiceTypes.CreateInput) => {
      try {
        await AdminUserService.update(user, Number(id));
        toast({
          title: "Success!",
          message: "Team Member Edited!",
          type: "success",
        });
        navigate("../");
      } catch (error) {
        useHandlerError(error, { title: "Team Member Edition" });
      }
    },[]);

    const fetchUserById = useCallback(async () => {
        try {
          const response = await AdminUserService.getById(Number(id));
          //@ts-ignore
          const user = response.data;
          reset(user);
        } catch (error) {
          useHandlerError(error);
          navigate(-1);
        }
      },[]);

    const { call: getUserById, isCalling } = useOnce(fetchUserById);

    useEffect(() => {
        getUserById()
    },[])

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
        title="Edit Member"
        titleIcon={<Add fontSize="large" />}
        p="40px"
        mb={"68px"}
      />
      <Container>
        <Paper sx={{ maxWidth: "716px", borderRadius: "0.625em", mx: "auto" }}>
            {
                !!!isCalling ?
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
                            Save
                        </Button>
                    </Stack>
                : 
                    <LoadingBox />
            }
        </Paper>
      </Container>
    </Box>
  );
};

export { TeamMembersEditForm };
