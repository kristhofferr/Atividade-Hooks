// Importamos useState para controlar o estado do tema
import {useState} from "react";
// Importamos o componente Toolbar (filho)
import Toolbar from "./Toolbar";
// Importamos o contexto que criamos
import { TemaContext } from "./ThemeContext";

function App(){
    // Estado "tema", que começa como "claro"
  // setTema é a função que altera esse estado
  const[tema, setTema]= useState ("claro");
  console.log(" tema atual é", tema)
  
  return(
    <TemaContext.Provider value={{tema, setTema}}>
       {/* Container com estilos que mudam conforme o tema */}
      <div style={{
        backgroundColor: tema ==="claro"?"white":"black",
         color:tema==="claro"?
         "black":"white",
         height:"100vh",
         width:"100vw",
         display:"flex",
         justifyContent:"center",
         alignItems:"center",
         flexDirection:"column"
         }}>
      {/* Renderiza o filho (Toolbar) */}
    <Toolbar/>
    </div>
    </TemaContext.Provider>
  );
}
export default App;