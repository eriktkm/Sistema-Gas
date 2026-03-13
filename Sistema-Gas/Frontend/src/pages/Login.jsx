import { useState } from "react";
import { Container, Paper, TextField, Button, Typography } from "@mui/material";

function Login({ setAuth, setLoginErro }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const handleLogin = () => {
    if (email === "admin" && senha === "1234") {
      setAuth(true);
      localStorage.setItem("isAutenticado", "true");
    } else {
      setLoginErro(true);
    }
  };

  return (
    <Container maxWidth="sm">
      <Paper
        elevation={4}
        sx={{
          padding: 4,
          marginTop: 10,
          borderRadius: 3,
          bgcolor: "#FDE2E4", // rosa claro suave
          boxShadow: "0 4px 12px rgba(163, 183, 208, 0.3)",
        }}
      >
        <Typography
          variant="h5"
          gutterBottom
          sx={{ fontWeight: "bold", color: "#1A374D", mb: 3 }}
        >
          Login do Sistema de Gás
        </Typography>
        <TextField
          label="Email"
          fullWidth
          margin="normal"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          sx={{
            "& .MuiInputLabel-root": { color: "#3A5068" },
            "& .MuiOutlinedInput-root": {
              "& fieldset": { borderColor: "#A8DADC" },
              "&:hover fieldset": { borderColor: "#B7E4C7" },
              "&.Mui-focused fieldset": { borderColor: "#5CDB95" },
            },
          }}
        />
        <TextField
          label="Senha"
          type="password"
          fullWidth
          margin="normal"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          sx={{
            "& .MuiInputLabel-root": { color: "#3A5068" },
            "& .MuiOutlinedInput-root": {
              "& fieldset": { borderColor: "#A8DADC" },
              "&:hover fieldset": { borderColor: "#B7E4C7" },
              "&.Mui-focused fieldset": { borderColor: "#5CDB95" },
            },
          }}
        />
        <Button
          variant="contained"
          fullWidth
          sx={{
            mt: 2,
            bgcolor: "primary.main",
            color: "#1A374D",
            fontWeight: "bold",
            ":hover": { bgcolor: "#5CDB95", color: "#173F3F" },
            textTransform: "none",
            boxShadow: "0 3px 8px rgba(92, 219, 149, 0.5)",
          }}
          onClick={handleLogin}
        >
          Entrar
        </Button>
      </Paper>
    </Container>
  );
}

export default Login;