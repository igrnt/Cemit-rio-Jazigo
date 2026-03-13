import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#2e7d32" // verde
    },
    secondary: {
      main: "#ff9800" // laranja
    }
  },
  typography: {
    fontFamily: "Arial"
  }
});

export default theme;