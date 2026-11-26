import type { IDateSchedule, IProject } from "../types/schedule.ts"

export const MOCK_DATES: IDateSchedule[] = [
  {
    dayMonth: "09/11",
    fullDate: "09/11/2026",
    dayPeriod: "Segunda-feira",
    shifts: [
      { name: "Manhã", times: ["08:30", "08:50", "09:10", "09:30", "09:50", "10:10"] },
      { name: "Noite", times: ["19:00", "19:20", "19:40", "20:00", "20:20", "20:40"] }
    ],
    sessions: [
      { id: 1, name: "Sessão 1", room: "Sala 1" }
    ]
  },
  {
    dayMonth: "10/11",
    fullDate: "10/11/2026",
    dayPeriod: "Terça-feira",
    shifts: [
      { name: "Manhã", times: ["08:30", "08:50", "09:10", "09:30", "09:50", "10:10"] },
      { name: "Noite", times: ["19:00", "19:20", "19:40", "20:00", "20:20", "20:40"] }
    ],
    sessions: [
      { id: 1, name: "Sessão 1", room: "Sala 1" }
    ]
  },
  {
    dayMonth: "11/11",
    fullDate: "11/11/2026",
    dayPeriod: "Quarta-feira",
    shifts: [
      { name: "Manhã", times: ["08:30", "08:50", "09:10", "09:30", "09:50", "10:10"] },
      { name: "Noite", times: ["19:00", "19:20", "19:40", "20:00", "20:20", "20:40"] }
    ],
    sessions: [
      { id: 1, name: "Sessão 1", room: "Sala 1" }
    ]
  },
  {
    dayMonth: "12/11",
    fullDate: "12/11/2026",
    dayPeriod: "Quinta-feira",
    shifts: [
      { name: "Manhã", times: ["08:30", "08:50", "09:10", "09:30", "09:50", "10:10"] },
      { name: "Noite", times: ["19:00", "19:20", "19:40", "20:00", "20:20", "20:40"] }
    ],
    sessions: [
      { id: 1, name: "Sessão 1", room: "Sala 1" }
    ]
  },
  {
    dayMonth: "13/11",
    fullDate: "13/11/2026",
    dayPeriod: "Sexta-feira",
    shifts: [
      { name: "Manhã", times: ["08:30", "08:50", "09:10", "09:30", "09:50", "10:10"] },
      { name: "Noite", times: ["19:00", "19:20", "19:40", "20:00", "20:20", "20:40"] }
    ],
    sessions: [
      { id: 1, name: "Sessão 1", room: "Sala 1" }
    ]
  }
]

export const MOCK_PROJECTS: IProject[] = [
  {
    id: 1,
    title: "Sistema de Gerenciamento de Tarefas",
    description: "Sistema para organizar e acompanhar rotinas de gestão, com foco em eficiência e tomada de decisão.",
    period: "Manhã",
    date: MOCK_DATES[0],
    authors: ["Alexandre Radmann", "Eduardo Enrique Silva"],
    evaluators: {
      home: {
        label: "Avaliadores da Casa",
        names: ["Guto Muniz"]
      },
      invited: {
        label: "Avaliadores Convidados",
        names: ["Bruna Gugliano"]
      },
      chair: {
        label: "Chair (Professor PD/PI)",
        names: ["Angelo", "Edécio"]
      }
    },
    tags: ["PD1"],
    session: { id: 1, name: "Sessão 1", room: "Sala 204" },
    time: "08:30",
    location: "Prédio Tech"
  },
  {
    id: 2,
    title: "Aplicativo de Controle Financeiro",
    description: "Aplicativo para gerenciar finanças pessoais, com recursos de orçamento, rastreamento de despesas e relatórios.",
    period: "Manhã",
    date: MOCK_DATES[0],
    evaluators: {
      home: {
        label: "Avaliadores da Casa",
        names: ["Guto Muniz"]
      },
      invited: {
        label: "Avaliadores Convidados",
        names: ["Bruna Gugliano"]
      },
      chair: {
        label: "Chair (Professor PD/PI)",
        names: ["Angelo"]
      }
    },
    authors: ["Charlie", "David"],
    tags: ["PD1"],
    session: { id: 1, name: "Sessão 1", room: "Sala 103" },
    time: "10:10",
    location: "Prédio Tech"
  },
  {
    id: 3,
    title: "Plataforma de E-commerce",
    description: "Plataforma para criação e gerenciamento de lojas online, com recursos de catálogo, carrinho de compras e pagamento.",
    period: "Noite",
    date: MOCK_DATES[0],
    authors: ["Eve", "Frank"],
    evaluators: {
      home: {
        label: "Avaliadores da Casa",
        names: ["Guto Muniz"]
      },
      invited: {
        label: "Avaliadores Convidados",
        names: ["Bruna Gugliano"]
      },
      chair: {
        label: "Chair (Professor PD/PI)",
        names: ["Angelo"]
      }
    },
    tags: ["PD2"],
    session: { id: 1, name: "Sessão 1", room: "Sala 201" },
    time: "19:00",
    location: "Prédio Principal"
  },
  {
    id: 4,
    title: "Sistema de Reservas de Hotéis",
    description: "Sistema para gerenciar reservas de hotéis, com recursos de disponibilidade, preços e confirmações.",
    period: "Noite",
    date: MOCK_DATES[0],
    authors: ["Grace", "Heidi"],
    evaluators: {
      home: {
        label: "Avaliadores da Casa",
        names: ["Guto Muniz"]
      },
      invited: {
        label: "Avaliadores Convidados",
        names: ["Bruna Gugliano"]
      },
      chair: {
        label: "Chair (Professor PD/PI)",
        names: ["Angelo"]
      }
    },
    tags: ["PD2"],
    session: { id: 1, name: "Sessão 2", room: "Sala 204" },
    time: "19:20",
    location: "Prédio Principal"
  },
  {
    id: 5,
    title: "Sistema de Gestão de Recursos Humanos",
    description: "Sistema para gerenciar recursos humanos, com funcionalidades de cadastro, acompanhamento e análise de desempenho.",
    period: "Manhã",
    date: MOCK_DATES[0],
    authors: ["Ivy", "Jack"],
    evaluators: {
      home: {
        label: "Avaliadores da Casa",
        names: ["Guto Muniz"]
      },
      invited: {
        label: "Avaliadores Convidados",
        names: ["Bruna Gugliano"]
      },
      chair: {
        label: "Chair (Professor PD/PI)",
        names: ["Angelo"]
      }
    },
    tags: ["PI"],
    session: { id: 1, name: "Sessão 1", room: "Sala 103" },
    time: "08:50",
    location: "Prédio Tech"
  }
]