import { useReducer, useState } from "react";

// Recebe o estado atual (lista de tarefas) e a ação a ser feita
function todoReducer(state, action) {
  switch (action.type) {
    case "adicionar":
      return [...state, { text: action.payload, concluida: false }];
    case "remover":
      return state.filter((_, index) => index !== action.payload);
    case "marcar":
      return state.map((item, index) =>
        index === action.payload
          ? { ...item, concluida: !item.concluida }
          : item
      );
    default:
      return state;
  }
}


// Componente App
function App() {
  // useReducer → lista de tarefas, dispatch envia ações
  const [tarefas, dispatch] = useReducer(todoReducer, []);
  // useState para controlar o input
  const [novaTarefa, setNovaTarefa] = useState("");

  // Função chamada ao adicionar tarefa
  const adicionarTarefa = () => {
    if (novaTarefa.trim() !== "") {
      dispatch({ type: "adicionar", payload: novaTarefa });
      setNovaTarefa(""); // limpa input
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "100vw",
        height: "100vh",
        backgroundColor: "#282c34",
        color: "white",
        paddingTop: "50px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1>Lista de Tarefas</h1>

      {/* Input para nova tarefa */}
      <input
        type="text"
        value={novaTarefa}
        onChange={(e) => setNovaTarefa(e.target.value)}
        placeholder="Digite uma tarefa"
        style={{ padding: "8px", width: "250px", marginBottom: "10px" }}
      />

      {/* Botão para adicionar */}
      <button
        onClick={adicionarTarefa}
        style={{
          padding: "8px 16px",
          marginBottom: "20px",
          cursor: "pointer",
          backgroundColor: "#61dafb",
          border: "none",
          borderRadius: "6px",
          fontWeight: "bold",
        }}
      >
        Adicionar
      </button>

      {/* Lista de tarefas */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {tarefas.map((tarefa, index) => (
          <li
            key={index}
            style={{
              marginBottom: "10px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <span
              style={{
                textDecoration: tarefa.concluida ? "line-through" : "none",
              }}
            >
              {tarefa.text}
            </span>

            {/* Botão para marcar como concluída */}
            <button
              onClick={() => dispatch({ type: "marcar", payload: index })}
              style={{
                padding: "4px 8px",
                cursor: "pointer",
                backgroundColor: "#98c379",
                border: "none",
                borderRadius: "4px",
                color: "black",
                fontWeight: "bold",
              }}
            >
              {tarefa.concluida ? "Desmarcar" : "Concluir"}
            </button>

            {/* Botão para remover tarefa */}
            <button
              onClick={() => dispatch({ type: "remover", payload: index })}
              style={{
                padding: "4px 8px",
                cursor: "pointer",
                backgroundColor: "#e06c75",
                border: "none",
                borderRadius: "4px",
                color: "white",
                fontWeight: "bold",
              }}
            >
              Remover
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
