import { useToggle } from "@hooks/useToggle";
import { AdminUser } from "@models/AdminUser";
import { Avatar } from "@mui/material";
import { Box } from "@mui/system";
import { LoadingBox } from "@ui/atoms/LoadingBox";
import React, { Suspense, useCallback, useState } from "react";
import AdminUserService from "@services/API/AdminUserService";
import useAuth from "@hooks/useAuth";
import { useHandlerError } from "@utils/useHadlerError";
import { useToast } from "@hooks/useToast";

const ModalEditProfileImage = React.lazy(
  () => import("./modal-edit-profile-image")
);

type EditAvatarProps = {
  user?: AdminUser;
};

const EditAvatar = ({ user }: EditAvatarProps) => {
  const toast = useToast();

  const { checkUser } = useAuth();

  const { value: openCrop, toggle: toggleOpenCrop } = useToggle();
  const { value: isSubmitting, toggle: toggleIsSubmitting } = useToggle();

  const [selectedCropAvatar, setSelectedCropAvatar] = useState<string | null>(
    null
  );

  const handlerUpload = useCallback(
    async (avatarFile: File, avatarBASE64?: string) => {
      toggleIsSubmitting(true)();
      toggleOpenCrop(false)();

      try {
        await AdminUserService.avatarUpload(avatarFile);
        await checkUser();
        setSelectedCropAvatar(avatarBASE64 ?? "");
        toast({
          title: "Success!",
          message: "Avatar Updated Successfully",
          type: "success",
        });
      } catch (error) {
        useHandlerError(error);
      } finally {
        toggleIsSubmitting(false)();
      }
    },
    []
  );

  const handlerCrop = useCallback(
    async (event: React.ChangeEvent<HTMLInputElement>) => {
      const files = event.currentTarget.files;
      if (!files) return;
      let reader = new FileReader();
      reader.addEventListener("load", () =>
        setSelectedCropAvatar(reader.result?.toString() || "")
      );
      reader.readAsDataURL(files[0]);

      if (event.currentTarget) event.currentTarget.files = null;
      toggleOpenCrop(true)();
    },
    []
  );
  return (
    <Box
      display={"flex"}
      justifyContent="center"
      component="label"
      htmlFor={"image-select"}
    >
      {(isSubmitting && <LoadingBox size={98} />) || (
        <Avatar
          src={user?.avatar}
          variant="rounded"
          sx={{ width: "98px", height: "98px", cursor: "pointer" }}
        />
      )}
      <Box
        component={"input"}
        display="none"
        type="file"
        onChange={handlerCrop}
        id={"image-select"}
        accept="image/*"
      />

      {openCrop && (
        <Suspense>
          <ModalEditProfileImage
            open={openCrop}
            avatar={selectedCropAvatar ?? (user?.avatar as string)}
            userId={user?.id}
            onClose={toggleOpenCrop(false)}
            onUpload={handlerUpload}
          />
        </Suspense>
      )}
    </Box>
  );
};

export { EditAvatar };
