import CartaoAluno from "./CartaoAluno";

function ListaAlunos(props) {
  if (props.alunos.length === 0) {
    return (
      <div className="no-students">
        <p>Nenhum aluno atende aos filtros aplicados.</p>
      </div>
    );
  }

  return (
    <div className="students-list-wrapper">
      {props.alunos.map((aluno) => (
        <CartaoAluno
          key={aluno.id}
          nome={aluno.nome}
          curso={aluno.curso}
          matricula={aluno.matricula}
          situacao={aluno.situacao}
          selecionado={aluno.id === props.alunoSelecionadoId}
          onSelecionar={() => props.onSetAlunoSelecionadoId(aluno.id)}
        />
      ))}
    </div>
  );
}

export default ListaAlunos;