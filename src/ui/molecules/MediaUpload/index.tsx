import { DragEvent, useCallback, useId, useState } from "react";
import { Stack } from "@mui/system";
import { Typography } from "@mui/material";
import UploadFile from "@assets/images/upload-file.svg";
import useEventListener from "@hooks/useEventListener";


const MediaUpload = () => {
  const id = useId();
  const [fileError, setFileError] = useState(false);

  const openAddMediaModal = useCallback((file: File) => {
    useEventListener.dispatchEvent("AddMediaButton", {
      file
    });
  }, []);

  const handlerUpload = useCallback(
    async (event: React.ChangeEvent<HTMLInputElement>) => {
      const files = event.currentTarget.files;
      if (!files) return;
      const isValidType =
        files[0].type.includes("pdf") || files[0].type.includes("image");
      if (isValidType && files[0].size <= 200000000) {
        openAddMediaModal(files[0])
        setFileError(false);
      } else {
        setFileError(true);
      }
      if (event.currentTarget) event.currentTarget.files = null;
    },
    [openAddMediaModal]
  );

  const handleDragOver = useCallback((event: DragEvent) => {
    event.preventDefault();
    event.stopPropagation();
  }, []);

  const handleDrop = (event: DragEvent) => {
    event.preventDefault();
    event.stopPropagation();

    const { files } = event.dataTransfer;

    if (files && files.length > 0) {
      openAddMediaModal(files[0])
      setFileError(false);
    }
  };

  const handleDragEnter = (event: DragEvent) => {
    event.currentTarget.classList.add("draggeOver");
  };

  const handleDragLeave = (event: DragEvent) => {
    event.currentTarget.classList.remove("draggeOver");
  };

  return (
    <Stack
      component={"label"}
      alignItems="center"
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      htmlFor={id}
      border={"3px dashed #1903d1"}
      bgcolor={"rgba(25, 3, 209, 0.03)"}
      width="100%"
      maxHeight={"150px"}
      p={4}
      spacing={3}
      sx={{
        borderRadius: 2,
        color: "#061235",
        ":hover,&.draggeOver": {
          border: "3px solid #1903d1",
          backgroundColor: " rgba(25, 3, 209, 0.1)",
        },

        input: {
          display: "none",
        },
      }}
    >
      <Typography
        color={"currentColor"}
        fontSize="1.2rem"
        sx={{ strong: { color: "#1903d1" } }}
      >
        Drag and drop files or <strong>Select File</strong>
      </Typography>
      <Stack
        spacing={1}
        sx={{
          img: {
            maxHeight: "42px",
          },
        }}
      >
        <img src={UploadFile} alt="upload files" />
        <Typography
          fontSize={".8rem"}
          color={!fileError ? "currentColor" : "#C53030"}
        >
          Limit of 200MB / Only images and pdf files
        </Typography>
      </Stack>
      <input
        type="file"
        onChange={handlerUpload}
        id={id}
        accept="image/*,.pdf"
      />
    </Stack>
  );
};

export default MediaUpload;
