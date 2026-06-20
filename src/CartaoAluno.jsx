import { useState } from "react";

function CartaoAluno(props) {
  const [presencas, setPresencas] = useState(0);

  function adicionarPresenca(e) {
    e.stopPropagation(); 
    setPresencas(presencas + 1);
  }


  const classeCartao = `student-card ${props.selecionado ? "selected" : ""}`;
  const classeBadge = `badge ${props.situacao === "Ativo" ? "ativo" : "trancado"}`;

  return (
    <div className={classeCartao} onClick={props.onSelecionar}>
      <div className="card-header">
        <h3>{props.nome}</h3>
        <span className={classeBadge}>{props.situacao}</span>
      </div>
      
      <p className="card-info"><strong>Curso:</strong> {props.curso}</p>
      <p className="card-info"><strong>Matrícula:</strong> {props.matricula}</p>
      
      <div className="card-footer">
        <span className="presence-text">Presenças: <strong>{presencas}</strong></span>
        <button className="btn-presence" onClick={adicionarPresenca}>
          Presença +
        </button>
      </div>
    </div>
  );
}

export default CartaoAluno;