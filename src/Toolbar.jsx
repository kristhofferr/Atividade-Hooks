// Importamos useContext para consumir o contexto
import { useContext } from "react";
// Importamos o contexto criado
import { TemaContext } from "./ThemeContext";

function Toolbar(){
     // Pegamos os valores compartilhados no contexto
  // tema = valor atual ("claro" ou "escuro")
  // setTema = função que altera o tema
    const {tema,setTema} = useContext(TemaContext);

    return(
        <>
              {/* Botão que altera o tema quando clicado */}
        <button
           // Se o tema for claro, troca para escuro. Se for escuro, troca para claro.
        onClick={()=> setTema(prev =>prev ==="claro"? "escuro":"claro")}>Trocar Tema</button>
        </>
    );
}
export default Toolbar;