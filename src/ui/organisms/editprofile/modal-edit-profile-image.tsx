import { Box, Button, Modal } from "@mui/material";
import { Stack } from "@mui/system";
import { ImageCrop, ImageCropRef } from "@ui/molecules/image-crop";
import { useCallback, useRef } from "react";
import ChangeImageLogin from "@assets/images/camera-profile.png";

type ModalEditProfileImageProps = {
  userId?: number;
  avatar: string | null;
  open: boolean;
  onClose: () => void;
  onUpload: (avatar: File, avatarBase64: string) => void;
};
export const ModalEditProfileImage = ({
  avatar,
  userId,
  open,
  onClose,
  onUpload,
}: ModalEditProfileImageProps) => {
  const cropRef = useRef<ImageCropRef | null>(null);

  const handlerUpload = useCallback(async () => {
    if (!cropRef.current) return;
    const { image, imageBASE64String } = cropRef.current;
    if (!image || !imageBASE64String) return;
    onUpload(image, imageBASE64String);
  }, [onUpload]);

  return (
    <Modal
      sx={{ background: "#000000c0" }}
      open={open}
      onClose={onClose}
      aria-labelledby="modal-edit-avatar"
      aria-describedby="modal-profile-avatar-crop"
    >
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: { xs: "90%", sm: "70%", md: "60%", lg: 610 },
          height: "auto",
          bgcolor: "#FFF",
          border: "none",
          boxShadow: 24,
          borderRadius: "2.5rem",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: "2.5rem",
          img: { maxWidth: 610, maxHeight: 610 },
        }}
      >
        <ImageCrop
          src={avatar ?? ChangeImageLogin}
          ref={cropRef}
          filename={`avatar-${userId}.png`}
        />

        <Stack spacing={2} mt={4} width={"100%"}>
          <Button variant="contained" onClick={handlerUpload}>
            Upload avatar
          </Button>
          <Button variant="contained" color="secondary" onClick={onClose}>
            Cancel
          </Button>
        </Stack>
      </Box>
    </Modal>
  );
};

export { ModalEditProfileImage as default };
