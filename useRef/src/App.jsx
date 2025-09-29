// Importamos o hook useRef do React
import { useRef } from "react";

function App() {
// Criamos uma referência chamada inputRef, que inicialmente é null
  // Essa referência será ligada ao input para que possamos manipulá-lo diretamente
  const inputRef = useRef(null);

    // Função que será chamada quando o botão for clicado
  // Ela acessa o elemento input (via inputRef.current) e chama .focus() para colocar o cursor nele
  function focarInput() {
    inputRef.current.focus();
  }
  return (
    <div
      style={{
        display: "flex", flexDirection: "column", justifyContent: "center",
         alignItems: "center",
        width: "100vw", minHeight:"100vh", backgroundColor: "black"
      }}>
             {/* Input de texto que recebe a referência (ref={inputRef}) */}
      <input ref={inputRef} type="text" placeholder="Digite algo aqui" style={{
        padding: "8px",
        width: "250px"
      }} />
            {/* Botão que chama a função focarInput quando clicado */}
      <button onClick={focarInput} style={{
        marginTop: "10px", padding: "8px 16px",
         width:"250px", cursor:"pointer", backgroundColor: "white", color: "black"
      }}>Focar no input</button>
    </div>

  );
}
export default App;