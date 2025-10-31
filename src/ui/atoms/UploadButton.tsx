import { Box, Button, Typography } from "@mui/material";
import {
  ChangeEvent,
  forwardRef,
  HTMLAttributes,
  useCallback,
  useState,
} from "react";
import { NumberFormatter } from "../../utils/numberFormatter";

interface UploadButtonProps extends HTMLAttributes<HTMLInputElement> {
  handleFile: (file: File | null) => void;
  error?: string;
}

const UploadButton = forwardRef<HTMLInputElement, UploadButtonProps>(
  ({ handleFile, error, ...rest }, ref, ) => {
    const [file, setFile] = useState<File | null>(null);

    const handlerChange = useCallback(
      (event: ChangeEvent<HTMLInputElement>) => {
        if (event.currentTarget.files?.length) {
          const [file] = event.currentTarget.files;
          handleFile(file);
          return setFile(file);
        }
        handleFile(null)
        return setFile(null);
      },
      []
    );

    return (
      <>
      <Button
        variant="contained"
        component="label"
        sx={{
          justifyContent: "space-between",
          fontWeight: 500,
          textTransform: "none",
          lineHeight: "1.25rem",
          fontFamily: "Montserrat",
          py: "1.1875rem",
          bgcolor: "#D9D9D9",
          color: "#727272",
          "&:hover": {
            bgcolor: "#D9D9D9",
          },
        }}
      >
        {file ? `${file.name} ` : "Select file"}
        <Typography fontSize={".75rem"}>
          {file && NumberFormatter.file_size(file.size)}
        </Typography>
        <input
          hidden
          type="file"
          onChange={handlerChange}
          ref={ref}
          {...rest}
        />
      </Button>
      {error && (
        <Box display={"flex"} justifyContent="start" mt={0.8}>
          <Typography color={"#9E145B"} fontSize=".8rem">
            {error}
          </Typography>
        </Box>
      )}
      </>
    );
  }
);

export { UploadButton };
