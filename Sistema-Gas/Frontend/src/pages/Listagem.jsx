import { DataGrid } from "@mui/x-data-grid";
import { TextField, Box } from "@mui/material";
import { useState } from "react";

function Listagem({ dados }) {
  const [busca, setBusca] = useState("");

  // Filtra por tipo de gás
  const filtrados = dados.filter((item) =>
    item.tipo.toLowerCase().includes(busca.toLowerCase())
  );

  const colunas = [
    { field: "id", headerName: "ID", width: 90 },
    { field: "peso", headerName: "Peso", width: 150 },
    { field: "tipo", headerName: "Tipo do Gás", width: 150 },
    { field: "preco", headerName: "Preço (R$)", width: 150 },
  ];

  return (
    <Box>
      {/* Campo de busca */}
      <TextField
        label="Buscar por tipo de gás"
        fullWidth
        sx={{
          mb: 2,
          "& .MuiInputLabel-root": { color: "#3A5068", fontWeight: "bold" },
          "& .MuiOutlinedInput-root": {
            "& fieldset": { borderColor: "#A8DADC" },
            "&:hover fieldset": { borderColor: "#B7E4C7" },
            "&.Mui-focused fieldset": { borderColor: "#5CDB95" },
          },
        }}
        onChange={(e) => setBusca(e.target.value)}
      />

      <div style={{ height: 450, width: "100%" }}>
        <DataGrid
          rows={filtrados}
          columns={colunas}
          pageSize={5}
          rowsPerPageOptions={[5]}
          sx={{
            boxShadow: 4,
            borderRadius: 2,
            border: "1px solid #A8DADC",
            backgroundColor: "#FDFDFD",
            "& .MuiDataGrid-columnHeaders": {
              backgroundColor: "#A8DADC", // azul bebê
              color: "#1A374D",
              fontWeight: "bold",
              fontSize: 16,
            },
            "& .MuiDataGrid-cell": {
              color: "#173F3F",
              fontSize: 15,
            },
            "& .MuiDataGrid-row:hover": {
              backgroundColor: "#B7E4C7", // verde claro hover
            },
            "& .MuiDataGrid-footerContainer": {
              borderTop: "1px solid #B7E4C7",
              backgroundColor: "#FDE2E4", // rosa claro
            },
            "& .MuiDataGrid-virtualScroller": {
              backgroundColor: "#FDFDFD",
            },
          }}
        />
      </div>
    </Box>
  );
}

export default Listagem;