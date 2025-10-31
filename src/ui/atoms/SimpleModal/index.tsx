import { Modal, Box, ModalProps, SxProps } from "@mui/material";

interface SimpleModal extends ModalProps {
  boxStyle?: SxProps;
}

const SimpleModal = ({ children, boxStyle, ...rest }: SimpleModal) => {
  return (
    <Modal {...rest}>
      <Box
        component={"div"}
        display="flex"
        justifyContent={"center"}
        py={8}
        sx={boxStyle}
      >
        {children}
      </Box>
    </Modal>
  );
};

export { SimpleModal };
