import { createTheme } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    blockStatus: {
      idle: string;
      typing: string;
      loading: string;
      done: string;
    };
  }

  interface PaletteOptions {
    blockStatus?: {
      idle: string;
      typing: string;
      loading: string;
      done: string;
    };
  }
}

const theme = createTheme({
  palette: {
    mode: "light",
    blockStatus: {
      idle: "#f5f5f5",
      typing: "#fff8e1",
      loading: "#fff8e1",
      done: "#e8f5e9",
    },
  },
  transitions: {
    duration: {
      short: 200,
    },
  },
});

export default theme;
