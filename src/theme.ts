import { createTheme } from "@mui/material/styles";
import type { ThemeOptions } from "@mui/material/styles";

export const themeOptions: ThemeOptions = {
  palette: {
    mode: "light",
    primary: { main: "#5f68e8" },
    secondary: { main: "#36e850" },
    divider: "#f1eeee",
    background: {
      default: "#ffffff", // Fondo blanco de la app
      paper: "#ffffff",   // Fondo blanco para Paper
    },
    text: {
      primary: "#000000", // Texto negro
      secondary: "#333333", // Texto gris oscuro
    },
  },
  typography: {
    h1: { fontFamily: "Roboto" },
    h2: { fontFamily: "Droid Sans" },
    h3: { fontFamily: "Open Sans" },
    h4: { fontFamily: "Open Sans" },
    h5: { fontFamily: "Open Sans" },
    h6: { fontFamily: "Open Sans" },
    subtitle1: { fontFamily: "Open Sans" },
    subtitle2: { fontFamily: "Open Sans" },
    body1: { fontFamily: "Open Sans" },
  },
};

const theme = createTheme(themeOptions);

export default theme;
