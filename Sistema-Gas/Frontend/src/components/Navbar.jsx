import { AppBar, Toolbar, Typography, Button } from "@mui/material";

function Navbar({ setAuth }) {
  const handleLogout = () => {
    setAuth(false);
    localStorage.removeItem("isAutenticado");
  };

  return (
    <AppBar position="static" sx={{ bgcolor: "primary.main", boxShadow: 3 }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: "bold", color: "#1A374D" }}>
          Sistema de Vendas de Gás
        </Typography>
        <Button
          color="secondary"
          variant="contained"
          onClick={handleLogout}
          sx={{
            fontWeight: "bold",
            ":hover": { bgcolor: "#95c5b8" },
            textTransform: "none",
          }}
        >
          Sair
        </Button>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;