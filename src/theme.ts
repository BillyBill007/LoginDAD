import { createTheme } from "@mui/material/styles";
import type { ThemeOptions } from "@mui/material/styles";

export const themeOptions: ThemeOptions = {
 palette: {
  mode: "dark",
  primary: { main: "#5f68e8" },
  secondary: { main: "#36e850" },
  divider: "#f1eeee",
  background: {
    default: "#121212", // fondo general
    paper: "#1e1e1e",   // fondo de Paper
  },
  text: {
    primary: "#ffffff",
    secondary: "#aaaaaa",
  },
},
typography: {
    h3: { fontFamily: "Open Sans" },
    body1: { fontFamily: "Open Sans" },
    subtitle2: { fontFamily: "Open Sans" },
    subtitle1: { fontFamily: "Open Sans" },
    h6: { fontFamily: "Open Sans" },
    h5: { fontFamily: "Open Sans" },
    h4: { fontFamily: "Open Sans" },
    h2: { fontFamily: "Droid Sans" },
    h1: { fontFamily: "Roboto" },
  },
};

const theme = createTheme(themeOptions);

export default theme;
