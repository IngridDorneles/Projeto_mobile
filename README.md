# Gerenciador de Tarefas (React)

Aplicação React para adicionar tarefas, marcá-las como concluídas e filtrá-las por status (Todas, Concluídas, Pendentes).
<img width="1898" height="811" alt="image" src="https://github.com/user-attachments/assets/e5cadfb4-2999-45e3-b1ac-7b93ee0277e8" />

## Como executar

```bash
yarn        # instala as dependências do package.json
yarn start  # abre em http://localhost:3000
```

## Estrutura

```
src/
├── App.js                      # Componente raiz, envolve tudo no TarefasProvider
├── App.css
├── index.js
├── context/
│   └── TarefasContext.js       # Estado global: createContext + useReducer
└── components/
    ├── FormularioTarefa.js     # Input + botão (estado local com useState)
    ├── Filtros.js              # Botões Todas / Concluídas / Pendentes
    ├── ListaDeTarefas.js       # Lista filtrada
    └── Tarefa.js               # Item com checkbox
```

## Conceitos utilizados

- **useContext + useReducer** para o estado global (tarefas e filtro).
- **useState** para o estado local do campo de texto.
- **Atualização imutável**: spread (`...`), `map` e `filter` — a lista original nunca é alterada diretamente.
- **Event listeners**: `onSubmit`, `onChange` e `onClick`.
