import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#A8DADC",  // azul bebê claro
    },
    secondary: {
      main: "#B7E4C7",  // verde claro
    },
    error: {
      main: "#F7CAC9",  // rosa claro (para alertas)
    },
    background: {
      default: "#FFF9FB", // fundo muito claro, quase branco com tom rosa
    },
  },
  typography: {
    fontFamily: "'Roboto', 'Helvetica', 'Arial', sans-serif",
  },
});

export default theme;