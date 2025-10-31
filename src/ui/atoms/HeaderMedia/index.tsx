import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
import LogoHeader from "../../../assets/images/media-gallery-header.svg";

const HeaderMedia = () => {
  const [fileCount, setFileCount] = useState(12);

  return (
    <Box
      sx={{
        height: "17vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
      }}
    >
      <Box sx={{width: '100%'}}>
        <Box sx={{ display: "flex", alignItems: "center" }} pl={4}>
          <img src={LogoHeader} alt="header-menu" style={{ width: ".9rem" }} />
          <Typography
            variant="h5"
            sx={{
              color: "#000",
              fontWeight: "700",
              fontFamily: "Montserrat",
              fontSize: "1.8rem",
            }}
            pl={1.3}
          >
            Media gallery
          </Typography>
        </Box>
        <Typography
          variant="body1"
          sx={{
            color: "#838383",
            fontFamily: "Montserrat",
            fontSize: "1.25rem",
          }}
          pl={4}
          pt={1}
        >
          {fileCount} files uploaded
        </Typography>
      </Box>
    </Box>
  );
};

export default HeaderMedia;