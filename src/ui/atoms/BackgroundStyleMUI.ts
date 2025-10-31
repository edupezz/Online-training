import { SxProps } from "@mui/material";

import React from "react";

const SxMUIBackground: SxProps = (props: any) => {
  return {
    backgroundColor: "#0B1435",
    color: "#fff",
    width: "100vw",
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  };
};

export default SxMUIBackground;
