import { useState } from "react";
import { ThemeProvider } from "@mui/material";
import theme from "./theme";

import Login from "./components/login";
import Navbar from "./components/navbar";
import Listagem from "./components/listagem";

function App(){

  const [isAutenticado,setAutenticado] = useState(
    localStorage.getItem("login") === "true"
  );

  return(

    <ThemeProvider theme={theme}>

      {!isAutenticado ? (

        <Login setAutenticado={setAutenticado}/>

      ) : (

        <>
          <Navbar setAutenticado={setAutenticado}/>
          <Listagem/>
        </>

      )}

    </ThemeProvider>

  );

}


export default App;