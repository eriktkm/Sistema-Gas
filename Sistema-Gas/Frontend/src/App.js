import React, { useState, useEffect } from "react";
import Login from "./pages/Login";
import Navbar from "./components/Navbar";
import Listagem from "./pages/Listagem";

import { Container, Grid, CircularProgress, Snackbar, Alert } from "@mui/material";

function App() {
  const [isAutenticado, setIsAutenticado] = useState(() => {
    return localStorage.getItem("isAutenticado") === "true";
  });

  const [loginErro, setLoginErro] = useState(false);
  const [loading, setLoading] = useState(true);
  const [dados, setDados] = useState([]);

  // Mock atualizado de vendas de gás
  useEffect(() => {
    if (isAutenticado) {
      setLoading(true);
      setTimeout(() => {
        const vendasMock = [
          { id: 1, peso: "13kg", tipo: "GLP", preco: 180 },
          { id: 2, peso: "13kg", tipo: "GN", preco: 120 },
          { id: 3, peso: "45kg", tipo: "GLP", preco: 300 },
          { id: 4, peso: "13kg", tipo: "GLP", preco: 60 },
          { id: 5, peso: "45kg", tipo: "GN", preco: 240 },
        ];
        setDados(vendasMock);
        setLoading(false);
      }, 1000);
    }
  }, [isAutenticado]);

  if (!isAutenticado) {
    return (
      <>
        <Login setAuth={setIsAutenticado} setLoginErro={setLoginErro} />
        <Snackbar
          open={loginErro}
          autoHideDuration={3000}
          onClose={() => setLoginErro(false)}
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
        >
          <Alert severity="error" onClose={() => setLoginErro(false)}>
            Usuário ou senha incorretos!
          </Alert>
        </Snackbar>
      </>
    );
  }

  return (
    <>
      <Navbar setAuth={setIsAutenticado} />
      <Container sx={{ mt: 4 }}>
        {loading ? (
          <Grid container justifyContent="center">
            <CircularProgress />
          </Grid>
        ) : (
          <Listagem dados={dados} />
        )}
      </Container>
    </>
  );
}

export default App;