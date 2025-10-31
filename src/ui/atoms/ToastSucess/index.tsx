import React, { useEffect, useState } from "react";
import { Box, IconButton } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CloseIcon from "@mui/icons-material/Close";
import useEventListener from "../../../hooks/useEventListener";

const ToastUpdate: React.FC = (callBackProps) => {
  const [close, setClose] = useState(true);

  const handleClose = () => {
    useEventListener.dispatchEvent("CloseToastEvent", {});
  };

  return (
    <Box
      sx={{
        backgroundColor: "#C6F6D5",
        width: "94%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
      pt={0.6}
      pb={0.6}
      mt={1}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          fontWeight: "500",
          fontSize: ".7rem",
          color: "#000",
        }}
        pl={2}
      >
        <CheckCircleIcon
          sx={{
            color: "#2F855A",
            fontSize: "1.1rem",
          }}
        />
        <strong
          style={{ margin: "0 .6rem", fontSize: ".8rem", fontWeight: "800" }}
        >
          Success
        </strong>{" "}
        Files uploaded
      </Box>
      <IconButton aria-label="delete" onClick={handleClose}>
        <CloseIcon sx={{ color: "#000", fontSize: "1.1rem" }} />
      </IconButton>
    </Box>
  );
};

export default ToastUpdate;
