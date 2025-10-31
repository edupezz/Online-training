import { Button } from "@mui/material";
import { Stack } from "@mui/system";
import React, { useEffect } from "react";
import { Loading } from "../../../../atoms/Loading";
import { Title } from "../../../../atoms/Title";

// import { Container } from './styles';

interface UploadingProps {
  progress: number;
  isFinished: boolean;
  onEnd?: () => void;
}

const Uploading = ({ progress, isFinished, onEnd }: UploadingProps) => {
  if (!isFinished)
    return (
      <Stack spacing={2} mb={4}>
        <Title sx={{ fontSize: "1.625rem" }}>We're importing it now</Title>

        <Title component={"h2"} sx={{ fontSize: "1.4375", color: "#838383" }}>
          Do not close this window
        </Title>
        <Loading value={progress} />
      </Stack>
    );

  return (
    <Stack spacing={2}>
      <Title sx={{ fontSize: "1.625rem" }}>You're all set</Title>

      <Title component={"h2"} sx={{ fontSize: "1.4375", color: "#838383" }}>
        Imported successfully
      </Title>

      <Button
        type={"submit"}
        disableElevation
        variant="contained"
        sx={{
          bgcolor: "#000000",
          py: "22px",
          fontFamily: "Montserrat",
          fontWeight: 500,
          "&:hover": { bgcolor: "#000000" },
        }}
        onClick={onEnd}
      >
        Ok
      </Button>
    </Stack>
  );
};

export { Uploading };
