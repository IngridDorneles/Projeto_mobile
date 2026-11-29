import React from 'react';
import { useTarefas } from '../context/TarefasContext';
import Tarefa from './Tarefa';

function ListaDeTarefas() {
  const { estado } = useTarefas();
  const { tarefas, filtro } = estado;

  // Filtra sem alterar a lista original
  const tarefasFiltradas = tarefas.filter((tarefa) => {
    if (filtro === 'concluidas') return tarefa.concluida;
    if (filtro === 'pendentes') return !tarefa.concluida;
    return true;
  });

  const totalConcluidas = tarefas.filter((t) => t.concluida).length;

  if (tarefasFiltradas.length === 0) {
    return <p className="vazio">🌸 Nenhuma tarefa por aqui. Que tal adicionar uma?</p>;
  }

  return (
    <>
      <ul className="lista">
        {tarefasFiltradas.map((tarefa) => (
          <Tarefa key={tarefa.id} tarefa={tarefa} />
        ))}
      </ul>
      <p className="resumo">
        {totalConcluidas} de {tarefas.length} tarefa(s) concluída(s)
      </p>
      {tarefas.length > 0 && totalConcluidas === tarefas.length && (
        <p className="parabens">🎉 Parabéns! Você concluiu todas as tarefas!</p>
      )}
    </>
  );
}

export default ListaDeTarefas;
