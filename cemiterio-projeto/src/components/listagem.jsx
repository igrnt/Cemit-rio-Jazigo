import { useEffect, useState } from "react";
import axios from "axios";
import { DataGrid } from "@mui/x-data-grid";
import { TextField, Container } from "@mui/material";

function Listagem(){

  const [dados, setDados] = useState([]);
  const [busca, setBusca] = useState("");

  useEffect(()=>{

    axios.get("http://localhost:8080/api/jazigos")
    .then(res=>{
      setDados(res.data);
    });

  },[]);

  const filtrados = dados.filter((j)=>
    j.setor.toLowerCase().includes(busca.toLowerCase())
  );

  const colunas = [
  { field: "id", headerName: "ID", width: 90 },
  { field: "tempoUso", headerName: "Tempo de Uso", width: 150 },
   { field: "familia", headerName: "Família Responsável", width: 150 },
  { field: "setor", headerName: "Setor", width: 150 },
  { field: "quadra", headerName: "Quadra", width: 150 },
  {
    field: "ocupado",
    headerName: "Ocupado",
    width: 150,
    renderCell: (params) => (params.row?.ocupado ? "Sim" : "Não")
  }
];

  return(

    <Container sx={{ marginTop: 4 }}>

      <TextField
        label="Buscar por setor"
        fullWidth
        sx={{ marginBottom: 2 }}
        onChange={(e)=>setBusca(e.target.value)}
      />

      <div style={{ height: 400, width: "100%" }}>

        <DataGrid
          rows={filtrados}
          columns={colunas}
          pageSizeOptions={[5]}
          initialState={{
            pagination: {
              paginationModel: { pageSize: 5 }
            }
          }}
        />

      </div>

    </Container>

  );

}

export default Listagem;