export type LocationKey = "ontarioCanada" | "saoLuisBrazil" | "brazil"

export type ExperienceEntry = {
  id: string
  status: "present" | "past"
  /** ISO yyyy-MM */
  start: string
  /** ISO yyyy-MM, null while ongoing */
  end: string | null
  role: {
    en: string
    pt: string
  }
  org: string
  orgUrl?: string
  locationKey: LocationKey
  remote: boolean
  summary: {
    en: string
    pt: string
  }
  featured: boolean
  stack: string[]
}

export const experience: ExperienceEntry[] = [
  {
    id: "carltonone",
    status: "present",
    start: "2026-04",
    end: null,
    role: { en: "Software Engineer", pt: "Engenheiro de Software" },
    org: "CarltonOne",
    orgUrl: "https://www.carltonone.com",
    locationKey: "ontarioCanada",
    remote: true,
    summary: {
      en: "Payment orchestration across international gateways, with hosted and embedded checkout. I work on transaction routing, fault tolerance and event-driven integrations.",
      pt: "Orquestração de pagamentos entre gateways internacionais, com checkout hospedado e embutido. Trabalho com roteamento de transações, tolerância a falhas e integrações orientadas a eventos.",
    },
    featured: true,
    stack: ["TypeScript", "NestJS", "Vue.js", "MySQL", "Redis", "Kafka", "Kubernetes", "Datadog"],
  },
  {
    id: "sanar",
    status: "past",
    start: "2025-05",
    end: "2026-04",
    role: { en: "Software Engineer", pt: "Engenheiro de Software" },
    org: "Sanar",
    orgUrl: "https://www.sanarsaude.com",
    locationKey: "brazil",
    remote: true,
    summary: {
      en: "Primary backend engineer for SanarFlix, a streaming platform for healthcare students. I built the backend for student performance metrics, reworked account synchronization, wrote the error-handling standard and set up distributed tracing.",
      pt: "Principal engenheiro backend do SanarFlix, plataforma de streaming para estudantes da saúde. Construí o backend das métricas de desempenho dos alunos, refiz a sincronização de contas, escrevi o padrão de tratamento de erros e implantei o rastreamento distribuído.",
    },
    featured: true,
    stack: ["TypeScript", "NestJS", "AWS (EKS)", "Redis", "MongoDB", "PostgreSQL", "OpenTelemetry", "SigNoz"],
  },
  {
    id: "emserh",
    status: "past",
    start: "2023-09",
    end: "2025-05",
    role: { en: "Software Developer", pt: "Desenvolvedor de Software" },
    org: "EMSERH",
    locationKey: "saoLuisBrazil",
    remote: false,
    summary: {
      en: "Hiring and budget control systems for Maranhão's public hospital services company, plus its infrastructure migration and CI/CD.",
      pt: "Sistemas de controle de contratações e orçamento para a empresa pública de serviços hospitalares do Maranhão, além da migração da infraestrutura e do CI/CD.",
    },
    featured: false,
    stack: ["TypeScript", "NestJS", "Next.js", "PostgreSQL", "Keycloak", "Docker"],
  },
  {
    id: "r2-tecnologia",
    status: "past",
    start: "2023-02",
    end: "2023-08",
    role: { en: "Web Developer", pt: "Desenvolvedor Web" },
    org: "R2 Tecnologia",
    locationKey: "brazil",
    remote: true,
    summary: {
      en: "Lead management and registration features, and a move from WordPress to React.",
      pt: "Funcionalidades de gestão de leads e cadastro, e a migração de WordPress para React.",
    },
    featured: false,
    stack: ["React", "Node.js", "MySQL", "WordPress"],
  },
]
