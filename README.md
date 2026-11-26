# 📅 Cronograma de Projetos — Bancas 2026

> Aplicação web para visualização e consulta do cronograma de apresentações de projetos (bancas), com filtragem por data e categoria, e exibição detalhada de cada projeto em modal.

---

## 📋 Sobre o Projeto

O **Cronograma de Projetos** é uma Single Page Application (SPA) desenvolvida para facilitar o acompanhamento das bancas de apresentação de projetos acadêmicos. A aplicação exibe uma grade de horários interativa organizada por data, turno (manhã/noite) e sessão (sala), permitindo que qualquer usuário consulte facilmente os projetos, seus autores, avaliadores e horários de apresentação.

### Principais funcionalidades

- 🗓️ **Filtragem por data** — navegue entre os dias de apresentação disponíveis
- 🏷️ **Filtragem por tag/categoria** — filtre projetos por disciplina (ex: PD1, PD2)
- 📊 **Grade de horários** — visualização em tabela com turnos, horários e sessões paralelas
- 📱 **Responsividade** — layout adaptado para mobile (lista compacta) e desktop (grade completa)
- 🪟 **Modal de detalhes** — ao clicar em um projeto, abre um modal com todas as informações: título, descrição, data, horário, sala, equipe e avaliadores

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Versão | Descrição |
|---|---|---|
| [React](https://react.dev/) | ^19.3.1 | Biblioteca principal de UI |
| [TypeScript](https://www.typescriptlang.org/) | ~7.0.2 | Tipagem estática |
| [Vite](https://vite.dev/) | ^8.3.6 | Bundler e dev server |
| [TailwindCSS](https://tailwindcss.com/) | ^4.3.5 | Estilização utilitária |
| [React Router](https://reactrouter.com/) | ^8.5.1 | Roteamento SPA |
| [react-responsive](https://github.com/contra/react-responsive) | ^10.0.1 | Media queries em React |
| [react-icons](https://react-icons.github.io/react-icons/) | ^5.7.0 | Ícones SVG |
| [oxlint](https://oxc.rs/docs/guide/usage/linter) | ^1.90.0 | Linter de alta performance |

---

## 📁 Estrutura do Projeto

```
cronograma-projetos/
├── public/                    # Arquivos públicos estáticos
├── src/
│   ├── assets/                # Imagens e recursos estáticos
│   ├── components/
│   │   ├── Filters/
│   │   │   ├── Date/
│   │   │   │   ├── DateFilter.tsx   # Componente de filtro por data
│   │   │   │   └── DateButton.tsx   # Botão individual de data
│   │   │   └── Tag/
│   │   │       ├── TagFilter.tsx    # Componente de filtro por tag
│   │   │       └── TagButton.tsx    # Botão individual de tag
│   │   ├── Header/
│   │   │   ├── Header.tsx           # Cabeçalho da aplicação
│   │   │   ├── Logo.tsx             # Logotipo
│   │   │   └── Actions.tsx          # Ações do header
│   │   ├── ProjectModal/
│   │   │   └── ProjectModal.tsx     # Modal de detalhes do projeto
│   │   ├── EmptyCell.tsx            # Célula vazia na grade de horários
│   │   ├── Hero.tsx                 # Seção hero com título e CTA
│   │   ├── ProjectCard.tsx          # Card clicável de projeto
│   │   ├── Schedule.tsx             # Grade principal de horários
│   │   └── Schedule2.tsx            # Variação alternativa da grade
│   ├── data/
│   │   └── mockDates.ts             # Dados mock: datas e projetos
│   ├── hooks/
│   │   └── useScrollTo.ts           # Hook de scroll suave por ID
│   ├── pages/
│   │   └── Home.tsx                 # Página principal (única rota)
│   ├── types/
│   │   └── schedule.ts              # Interfaces TypeScript do domínio
│   ├── App.tsx                      # Configuração do roteador e root
│   └── App.css                      # Estilos globais
├── index.html                       # HTML raiz
├── vite.config.ts                   # Configuração do Vite
├── tsconfig.json                    # Configuração base do TypeScript
├── tsconfig.app.json                # Configuração do TypeScript para a app
├── tsconfig.node.json               # Configuração do TypeScript para o Node
├── .oxlintrc.json                   # Regras do linter Oxlint
├── .gitignore
└── package.json
```

---

## 🧩 Arquitetura e Componentes

### Tipos de domínio (`src/types/schedule.ts`)

```ts
ISession       // Sessão paralela de apresentação (id, nome, sala)
IShift         // Turno do dia (Manhã / Noite) com lista de horários
IDateSchedule  // Dia de apresentação com turnos e sessões
IProject       // Projeto com título, descrição, autores, avaliadores, data, horário e tags
```

### Fluxo de dados

```
mockDates.ts (MOCK_DATES / MOCK_PROJECTS)
        │
        ▼
   Home.tsx  ──── estado: selectedDate, selectedTag
        │
        ├── DateFilter  → permite selecionar o dia
        ├── TagFilter   → filtra por categoria (PD1, PD2, etc.)
        └── Schedule    → recebe date + tag, filtra projetos e renderiza a grade
                 │
                 ├── ProjectCard (clicável)
                 ├── EmptyCell (slot vazio)
                 └── ProjectModal (abre ao clicar num card)
```

### Responsividade

| Breakpoint | Comportamento |
|---|---|
| **Mobile** (`< 1024px`) | Exibe apenas os cards de projetos existentes, sem células vazias, em coluna única |
| **Desktop** (`≥ 1024px`) | Exibe a grade completa com colunas de sessão, células vazias e horários destacados |

A detecção é feita via `useMediaQuery` do `react-responsive` dentro de `Schedule.tsx`.

---

## ⚙️ Como Rodar o Projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/) >= 18
- npm >= 9

### Instalação e execução

```bash
# 1. Clone o repositório
git clone <url-do-repositorio>
cd cronograma-projetos

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`.

### Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento com HMR |
| `npm run build` | Gera o build de produção (`tsc -b && vite build`) |
| `npm run preview` | Serve o build de produção localmente |
| `npm run lint` | Executa o linter Oxlint no código-fonte |

---

## 📊 Modelo de Dados

### Projeto (`IProject`)

```ts
{
  id: number
  title: string
  description: string
  period: "Manhã" | "Noite"
  time: string           // ex: "08:30"
  sessionId: number      // referência à sessão (sala)
  date: IDateSchedule    // referência ao dia de apresentação
  tags: string[]         // ex: ["PD1"]
  authors: string[]
  evaluators: {
    home:    { label: string; names: string[] }  // Avaliadores da Casa
    invited: { label: string; names: string[] }  // Avaliadores Convidados
    chair:   { label: string; names: string[] }  // Chair (Professor PD/PI)
  }
}
```

---

## 🧪 Linting

O projeto usa [Oxlint](https://oxc.rs/docs/guide/usage/linter) como linter principal, configurado em [`.oxlintrc.json`](.oxlintrc.json) com as regras de React habilitadas.

```bash
npm run lint
```

Para habilitar regras com *type-awareness* (TypeScript), instale `oxlint-tsgolint` e adicione ao `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

---

## 🚀 Build de Produção

```bash
npm run build
```

Os artefatos são gerados na pasta `dist/`. Para pré-visualizar localmente:

```bash
npm run preview
```

---

## 🤝 Contribuindo

1. Crie uma branch para sua feature: `git checkout -b feature/minha-feature`
2. Commit suas alterações: `git commit -m 'feat: adiciona minha feature'`
3. Push para a branch: `git push origin feature/minha-feature`
4. Abra um Pull Request

---

## 📄 Licença

Este projeto é privado (`"private": true` no `package.json`).
