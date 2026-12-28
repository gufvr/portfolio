type LocalizedText = { pt: string; en: string };

export type JourneyEntry = {
  title: LocalizedText;
  organization?: string;
  period?: LocalizedText;
  description: LocalizedText;
  highlight?: { title: LocalizedText; description: LocalizedText };
};

export const journey: JourneyEntry[] = [
  {
    title: { pt: 'Analista de Suporte N1', en: 'Level 1 Support Analyst' },
    organization: 'Eduzz',
    period: { pt: 'Atual', en: 'Current' },
    description: {
      pt: 'Atuo com suporte técnico, incidentes, investigação de falhas, resolução de problemas e melhoria contínua.',
      en: 'I work in technical support, handling incidents, investigating failures, solving problems and supporting continuous improvement.',
    },
    highlight: {
      title: { pt: 'Destaque na experiência', en: 'Professional highlight' },
      description: {
        pt: 'Liderei a frente operacional do projeto de reformulação completa da funcionalidade de troca de titularidade da Eduzz. Fui responsável pela concepção e prototipagem de uma nova solução com apoio de IA, considerando a experiência do cliente (CX), as regras fiscais e financeiras, a segurança, a robustez e a agilidade do processo. A proposta recebeu feedback positivo da equipe de tecnologia, foi aprovada e posteriormente implementada.',
        en: "I led the operational side of a project to completely redesign Eduzz's ownership transfer functionality. I was responsible for designing and prototyping a new solution with the help of AI, considering customer experience (CX), tax and financial business rules, security, reliability, and operational efficiency. The proposal received positive feedback from the technology team, was approved, and subsequently implemented.",
      },
    },
  },
  {
    title: { pt: 'Análise e Desenvolvimento de Sistemas', en: 'Systems Analysis and Development' },
    organization: 'Centro Universitário União das Américas Descomplica',
    period: { pt: 'Conclusão em junho de 2026', en: 'Graduated June 2026' },
    description: { pt: 'Formação concluída.', en: 'Degree completed.' },
  },
  {
    title: { pt: 'Aprendizado contínuo', en: 'Continuous learning' },
    description: {
      pt: 'Sigo aprendendo e praticando desenvolvimento de software, qualidade, automação e infraestrutura.',
      en: 'I continue learning and practicing software development, quality, automation and infrastructure.',
    },
  },
];
