import { useCallback } from "react";
import { useQuery } from "react-query";
import { Stack, Box, Container, Paper } from "@mui/material";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";

import { PageHeader } from "@ui/atoms/PageHeader";

import { AdminUserServiceTypes } from "@models/services/AdminUserService";
import AdminUserService from "@services/API/AdminUserService";
import { sanitizerObject } from "@utils/sanitizeObject ";
import { useHandlerError } from "@utils/useHadlerError";
import useAuth from "@hooks/useAuth";
import { useToast } from "@hooks/useToast";

import { yup } from "@helper/validator/yup";

import { LoadingBox } from "@ui/atoms/LoadingBox";
import { ProfileForm } from "./EditProfileForm";

import { EditAvatar } from "./edit-avatar";
import { Logout } from "./logout";

const schema = yup.object({
  first_name: yup.string(),
  last_name: yup.string(),
  email: yup.string().email(),
  current_password: yup.string(),
  password: yup.string(),
  password_confirmation: yup.string(),
});

const EditProfile = () => {
  const { logout, checkUser } = useAuth();
  const toast = useToast();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AdminUserServiceTypes.OutputUser>({
    resolver: yupResolver(schema),
  });

  const {
    data: user,
    isLoading,
    isFetching,
  } = useQuery(
    ["me"],
    async () => {
      try {
        const user = await AdminUserService.me();
        reset(user);
        return user;
      } catch (error) {
        useHandlerError(error);
      }
    },
    { refetchOnWindowFocus: false, cacheTime: 0 }
  );

  const sendUpdateUserForm = useCallback(
    async (user: AdminUserServiceTypes.OutputUser) => {
      const userDataToPatch = sanitizerObject(user);
      try {
        //@ts-ignore
        await AdminUserService.update(userDataToPatch, user.id);
        toast({
          title: "Success!",
          message: "Profile Updated Successfully",
          type: "success",
        });
        await checkUser();
      } catch (error) {
        useHandlerError(error, { title: "Profile Update" });
      }
    },
    [user]
  );

  return (
    <Stack spacing={4}>
      <PageHeader title="Profile" ActionComponent={<Logout />} />
      <Box>
        {!isLoading && !isFetching ? (
          <Container maxWidth="md">
            <Paper>
              <Stack spacing={4} py={4} justifyContent="center">
                <EditAvatar user={user} />
                {user && (
                  <ProfileForm
                    onSubmit={handleSubmit(sendUpdateUserForm)}
                    register={register}
                    errors={errors}
                    isSubmitting={isSubmitting}
                  />
                )}
              </Stack>
            </Paper>
          </Container>
        ) : (
          <LoadingBox />
        )}
      </Box>
    </Stack>
  );
};

export { EditProfile };
export default EditProfile;
