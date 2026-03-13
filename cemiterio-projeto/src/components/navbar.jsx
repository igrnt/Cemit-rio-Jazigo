import { AppBar, Toolbar, Typography, Button } from "@mui/material";

function Navbar({ setAutenticado }) {

  const logout = () => {
    localStorage.removeItem("login");
    setAutenticado(false);
  };

  return(

    <AppBar position="static">

      <Toolbar>

        <Typography sx={{flexGrow:1}}>
          Sistema de Cemitério
        </Typography>

        <Button color="inherit" onClick={logout}>
          Sair
        </Button>

      </Toolbar>

    </AppBar>

  );

}

export default Navbar;