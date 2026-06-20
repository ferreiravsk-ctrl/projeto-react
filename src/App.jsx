import { useState } from "react";
import ContadorPresencas from "./ContadorPresencas";
import ListaAlunos from "./ListaAlunos";

const dadosAlunos = [
  { id: 1, nome: "Ana Silva", curso: "Sistemas de Informação", matricula: "2026001", situacao: "Ativo" },
  { id: 2, nome: "Bruno Costa", curso: "Ciência da Computação", matricula: "2026002", situacao: "Trancado" },
  { id: 3, nome: "Carlos Souza", curso: "Engenharia de Software", matricula: "2026003", situacao: "Ativo" },
  { id: 4, nome: "Daniela Lima", curso: "Análise de Sistemas", matricula: "2026004", situacao: "Ativo" },
  { id: 5, nome: "Eduardo Alves", curso: "Sistemas de Informação", matricula: "2026005", situacao: "Trancado" },
];

function App() {
  const [filtroSituacao, setFiltroSituacao] = useState("todos");
  const [alunoSelecionadoId, setAlunoSelecionadoId] = useState(null);
  const [termoBusca, setTermoBusca] = useState("");

  const alunosFiltrados = dadosAlunos.filter((aluno) => {
    const atendeSituacao = filtroSituacao === "todos" || aluno.situacao === "Ativo";
    const atendeNome = aluno.nome.toLowerCase().includes(termoBusca.toLowerCase());
    return atendeSituacao && atendeNome;
  });

  return (
    <div className="dashboard-container">
      
     
      <header className="dashboard-header">
        <h1>Painel da Turma</h1>
        <p>Gerenciamento, Filtros e Controle de Presenças</p>
      </header>

 
      <section className="controls-section">
        <div className="controls-grid">

          <div className="search-box">
            <label htmlFor="busca">Filtrar por Nome</label>
            <input
              id="busca"
              type="text"
              className="search-input"
              placeholder="Digite um nome para buscar..."
              value={termoBusca}
              onChange={(e) => setTermoBusca(e.target.value)}
            />
          </div>

          <ContadorPresencas />
        </div>


        <div className="filter-bar">
          <span className="filter-label">Situação:</span>
          <button 
            className={`btn-filter ${filtroSituacao === "todos" ? "active" : ""}`}
            onClick={() => setFiltroSituacao("todos")}
          >
            Todos ({dadosAlunos.length})
          </button>
          <button 
            className={`btn-filter ${filtroSituacao === "Ativo" ? "active" : ""}`}
            onClick={() => setFiltroSituacao("Ativo")}
          >
            Somente Ativos ({dadosAlunos.filter(a => a.situacao === "Ativo").length})
          </button>
        </div>
      </section>


      <main className="list-section">
        <h3>Alunos Listados ({alunosFiltrados.length})</h3>
        <ListaAlunos 
          alunos={alunosFiltrados} 
          alunoSelecionadoId={alunoSelecionadoId}
          onSetAlunoSelecionadoId={setAlunoSelecionadoId}
        />
      </main>

    </div>
  );
}

export default App;