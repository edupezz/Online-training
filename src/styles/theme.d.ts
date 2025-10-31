import { Theme, ThemeOptions, Palette } from "@mui/material/styles";

declare module "@mui/material/styles" {
  export interface Palette {
    keirus_yellow: Palette["primary"];
    editor_text: Palette["primary"];
    editor: Palette["primary"];
  }
  export interface PaletteOptions {
    keirus_yellow: PaletteOptions["primary"];
    editor_text: Palette["primary"];
    editor: Palette["primary"];
  }

  export interface ButtonPropsColorOverrides {
    keirus_yellow: Palette["primary"];
    editor_text: Palette["primary"];
    editor: Palette["primary"];
  }
}

declare module "@mui/material/Button" {
  interface ButtonPropsColorOverrides {
    keirus_yellow: true;
    editor_text: true;
    editor: true;
  }
  interface ButtonPropsVariantOverrides {
    editor: true;
  }
}

declare module "@mui/material/Radio" {
  interface RadioPropsColorOverrides {
    keirus_yellow: true;
    editor_text: true;
    editor: true;
  }
}

declare module "@mui/material/Checkbox" {
  interface CheckboxPropsColorOverrides {
    keirus_yellow: true;
    editor_text: true;
    editor: true;
  }
}
declare module "@mui/material/InputBase" {
  interface InputBasePropsColorOverrides {
    keirus_yellow: true;
    editor_text: true;
    editor: true;
  }
}
