# Painel de Controle de Alunos – Dashboard React + Vite

Este projeto é um **Dashboard de Gerenciamento Escolar** desenvolvido em React utilizando o ecossistema rápido do Vite. A aplicação engloba desde conceitos básicos de componentização e passagem de propriedades até manipulação avançada de estados combinados, filtros dinâmicos e estilização modular corporativa (padrão *Clean-Tech*).

O projeto foi construído incrementalmente seguindo as orientações de um roteiro prático composto por **10 atividades sequenciais**.

---

## Funcionalidades Integradas (Atividades 1 a 10)

* **Componentização e Props:** Estrutura modular dividida entre cartões individuais (`CartaoAluno`), listagem genérica (`ListaAlunos`), contador global (`ContadorPresencas`) e o orquestrador principal (`App`).
* **Renderização Dinâmica:** Geração automatizada de componentes a partir de uma coleção de dados via método `.map()` do JavaScript.
* **Gerenciamento de Estados Individuais vs. Globais:**
    * Um contador geral e centralizado no topo do dashboard.
    * Contadores de presenças isolados e independentes dentro de cada cartão de aluno.
* **Múltiplos Filtros Simultâneos:** Barra de filtragem por situação acadêmica (Ativos / Todos) operando em conjunto com uma barra de busca em tempo real por nome do estudante.
* **Destaque e Seleção Visual:** Mecanismo de clique que gerencia o estado do aluno selecionado no momento, aplicando uma estilização de destaque.
* **Estilização Profissional Externa:** Separação rígida de responsabilidades de estilo, concentrando todo o layout, CSS Grid Responsivo, efeitos de foco e *hover* no arquivo `index.css` por meio de variáveis CSS (`:root`).

---

## 🎨 Arquitetura Visual e Design

A interface foi projetada utilizando a paleta **Ocean Blue Serenity**, adaptada para uma estética corporativa de tecnologia:
* Layout em **CSS Grid** adaptável, que distribui os cartões lado a lado em telas maiores.
* Efeitos visuais fluidos (`transition`) em botões, campos de entrada e cartões.
* Badges semânticas coloridas para indicar visualmente a situação do aluno ("Ativo" ou "Trancado").
* Destaque lateral verde e elevação de sombra ao selecionar um estudante.

---

## 📂 Estrutura do Projeto

```text
meu-projeto-react/
├── src/
│   │
│   ├── CartaoAluno.jsx     # Card individual com contador próprio e badge
│   │── ContadorPresencas.jsx # Painel do contador de presenças geral
│   │── ListaAlunos.jsx     # Gerenciador da grade de alunos e estados vazios
│   ├── App.jsx                # Componente principal, base de dados e estados de filtro
│   ├── index.css              # Arquitetura de estilos globais e variáveis de design
│   └── main.jsx               # Ponto de entrada do React e importação do CSS global
├── package.json               # Dependências e scripts do projeto
└── README.md                  # Documentação do projeto