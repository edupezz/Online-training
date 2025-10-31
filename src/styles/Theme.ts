import { createTheme } from "@mui/material";
const { palette } = createTheme();

const CustomColors = {
  keirus_yellow: palette.augmentColor({ color: { main: "#F1BF24" } }),
  editor: palette.augmentColor({
    color: { main: "#72CFCF", dark: "#495A8B" },
  }),
  editor_text: palette.augmentColor({ color: { main: "#fff" } }),
};
export const KeirusTheme = createTheme({
  palette: {
    mode: "light",
    background: {
      default: "#fff",
      paper: "#fff",
    },
    primary: {
      dark: "#000000",
      main: "#000000",
    },
    secondary: {
      main: "#EEEEEE",
    },
    text: {
      primary: "#000",
      secondary: "#838383",
    },
    ...CustomColors,
  },
  typography: {
    fontFamily: ["'Montserrat'", "sans-serif"].join(","),
    allVariants: {
      color: "#000",
    },
  },

  components: {
    MuiTypography: {
      defaultProps: {
        color: "text.primary",
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          paddingTop: "22px",
          paddingBottom: "22px",
        },
      },
      variants: [
        {
          props: { variant: "editor" },
          style: {
            background: "none",
            p: "8px",
            textTransform: "capitalize",
          },
        },
      ],
    },
  },
});
