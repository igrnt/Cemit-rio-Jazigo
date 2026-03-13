import { useState } from "react";
import { Container, Paper, TextField, Button } from "@mui/material";
import axios from "axios";

function Login({ setAutenticado }) {

  const [usuario,setUsuario] = useState("");
  const [senha,setSenha] = useState("");

  const fazerLogin = async () => {

    const res = await axios.post("http://localhost:8080/api/login",{
      usuario,
      senha
    });

    if(res.data === true){
      localStorage.setItem("login",true);
      setAutenticado(true);
    }else{
      alert("Usuário ou senha incorretos");
    }

  };

  return(

    <Container maxWidth="sm">

      <Paper sx={{padding:4, marginTop:10}}>

        <h2>Login</h2>

        <TextField
          label="Usuário"
          fullWidth
          margin="normal"
          onChange={(e)=>setUsuario(e.target.value)}
        />

        <TextField
          label="Senha"
          type="password"
          fullWidth
          margin="normal"
          onChange={(e)=>setSenha(e.target.value)}
        />

        <Button
          variant="contained"
          fullWidth
          onClick={fazerLogin}
        >
          Entrar
        </Button>

      </Paper>

    </Container>

  );
}

export default Login;