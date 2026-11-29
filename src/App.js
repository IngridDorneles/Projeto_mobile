import React from 'react';
import { TarefasProvider } from './context/TarefasContext';
import FormularioTarefa from './components/FormularioTarefa';
import Filtros from './components/Filtros';
import ListaDeTarefas from './components/ListaDeTarefas';

function App() {
  return (
    <TarefasProvider>
      <div className="container">
        <h1>🌈 Gerenciador de Tarefas</h1>
        <p className="subtitulo">Organize seu dia com mais cor! ✨</p>
        <FormularioTarefa />
        <Filtros />
        <ListaDeTarefas />
      </div>
    </TarefasProvider>
  );
}

export default App;
