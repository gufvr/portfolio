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
      title: { pt: 'Destaque na experiência', en: 'Experience highlight' },
      description: {
        pt: 'Liderei o lado operacional de uma troca de titularidade e, com apoio de IA, concebi e prototipei uma solução considerando experiência do cliente, regras fiscais e financeiras, segurança, robustez e agilidade. O protótipo recebeu feedback positivo e foi aceito pela equipe de tecnologia.',
        en: 'I led the operational side of an ownership transfer and, with AI support, conceived and prototyped a solution considering customer experience, tax and financial rules, security, robustness and agility. The prototype received positive feedback and was accepted by the technology team.',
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
