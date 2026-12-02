// Fase de Levantamento (Diagnóstico TI 360, v1.0 preliminar): 8 dimensões, 32 critérios e 68 requisitos.
// Fonte: planilha "02_Diagnostico_TI360_Atualizado". Ids fixos e gravados no banco (critério D0101..D0804; requisito r1..r6 dentro do critério):
// NUNCA renumere nem reaproveite. As referências (COBIT, NIST, CIS) são preliminares: a planilha manda validar licenças antes de uso comercial,
// por isso a tela mostra referências e evidência esperada só para a equipe SAN.

export const LEV_NOTAS = [
  ['0', '0 — Inexistente: prática comprovadamente inexistente'],
  ['1', '1 — Reativo: informal e pontual'],
  ['2', '2 — Gerenciado: regular, com responsáveis e controles básicos'],
  ['3', '3 — Padronizado: procedimento definido e aplicado'],
  ['4', '4 — Mensurado: indicadores e metas acompanhados'],
  ['5', '5 — Otimizado: melhoria contínua demonstrada'],
  ['NA', 'NA — Não aplicável: justificar'],
  ['NV', 'NV — Não verificado: evidências insuficientes'],
]

// Resposta do cliente e da SAN à pergunta central do critério.
export const LEV_RESP = [
  ['sim', 'Sim'],
  ['parcial', 'Parcialmente'],
  ['nao', 'Não'],
  ['naosei', 'Não sei'],
]
// Existência de evidência de cada requisito.
export const LEV_EVID = [
  ['tem', 'Existe evidência'],
  ['parcial', 'Evidência parcial'],
  ['nao', 'Não existe'],
  ['naosei', 'Não sei'],
]

// Peso de cada dimensão no IMT (decisão de 02/12/2026: Segurança e Riscos pesam o dobro; as demais, 1).
export const LEV_PESO_DIM = { D01: 1, D02: 1, D03: 2, D04: 1, D05: 1, D06: 2, D07: 1, D08: 1 }

export const LEV_DIMS = [
  {
    "id": "D01",
    "n": "Governança e Estratégia"
  },
  {
    "id": "D02",
    "n": "Gestão e Recursos"
  },
  {
    "id": "D03",
    "n": "Riscos e Conformidade"
  },
  {
    "id": "D04",
    "n": "Infraestrutura e Sistemas"
  },
  {
    "id": "D05",
    "n": "Serviços e Operações"
  },
  {
    "id": "D06",
    "n": "Segurança e Continuidade"
  },
  {
    "id": "D07",
    "n": "Dados e Inteligência"
  },
  {
    "id": "D08",
    "n": "Inovação e Evolução"
  }
]

export const LEV_CRITS = [
  {
    "id": "D0101",
    "cod": "D01.01",
    "d": "D01",
    "t": "Planejamento estratégico",
    "q": "A tecnologia é planejada considerando os objetivos de crescimento?",
    "reqs": [
      {
        "k": "r1",
        "cod": "D01.01.01",
        "t": "Objetivos tecnológicos alinhados ao negócio",
        "ev": "Plano ou registro de metas",
        "ref": "APO02",
        "p": 1
      },
      {
        "k": "r2",
        "cod": "D01.01.02",
        "t": "Prioridades tecnológicas revisadas",
        "ev": "Registro de revisão",
        "ref": "APO02",
        "p": 1
      }
    ]
  },
  {
    "id": "D0102",
    "cod": "D01.02",
    "d": "D01",
    "t": "Responsabilidades",
    "q": "Existem responsáveis pelas decisões de tecnologia?",
    "reqs": [
      {
        "k": "r1",
        "cod": "D01.02.01",
        "t": "Responsáveis e autoridade definidos",
        "ev": "Atribuições ou organograma",
        "ref": "EDM01",
        "p": 1
      },
      {
        "k": "r2",
        "cod": "D01.02.02",
        "t": "Decisões e escalonamento definidos",
        "ev": "Atas ou fluxos de decisão",
        "ref": "EDM01",
        "p": 1
      }
    ]
  },
  {
    "id": "D0103",
    "cod": "D01.03",
    "d": "D01",
    "t": "Indicadores",
    "q": "A empresa acompanha o desempenho da tecnologia?",
    "reqs": [
      {
        "k": "r1",
        "cod": "D01.03.01",
        "t": "Indicadores de TI definidos",
        "ev": "Lista de indicadores",
        "ref": "MEA01",
        "p": 1
      },
      {
        "k": "r2",
        "cod": "D01.03.02",
        "t": "Resultados acompanhados",
        "ev": "Histórico de indicadores",
        "ref": "MEA01",
        "p": 1
      }
    ]
  },
  {
    "id": "D0104",
    "cod": "D01.04",
    "d": "D01",
    "t": "Geração de valor",
    "q": "A empresa avalia resultados dos investimentos em tecnologia?",
    "reqs": [
      {
        "k": "r1",
        "cod": "D01.04.01",
        "t": "Benefícios esperados definidos",
        "ev": "Justificativas de investimento",
        "ref": "EDM02",
        "p": 1
      },
      {
        "k": "r2",
        "cod": "D01.04.02",
        "t": "Benefícios realizados avaliados",
        "ev": "Registros de resultados",
        "ref": "EDM02",
        "p": 1
      }
    ]
  },
  {
    "id": "D0201",
    "cod": "D02.01",
    "d": "D02",
    "t": "Investimentos e custos",
    "q": "Os gastos com tecnologia são planejados e controlados?",
    "reqs": [
      {
        "k": "r1",
        "cod": "D02.01.01",
        "t": "Orçamento ou previsão de gastos",
        "ev": "Orçamento",
        "ref": "APO06",
        "p": 1
      },
      {
        "k": "r2",
        "cod": "D02.01.02",
        "t": "Gastos acompanhados",
        "ev": "Controle financeiro",
        "ref": "APO06",
        "p": 1
      }
    ]
  },
  {
    "id": "D0202",
    "cod": "D02.02",
    "d": "D02",
    "t": "Fornecedores",
    "q": "A empresa acompanha a qualidade dos fornecedores de TI?",
    "reqs": [
      {
        "k": "r1",
        "cod": "D02.02.01",
        "t": "Responsabilidades e entregas acordadas",
        "ev": "Contratos ou acordos",
        "ref": "APO10",
        "p": 1
      },
      {
        "k": "r2",
        "cod": "D02.02.02",
        "t": "Desempenho de fornecedores avaliado",
        "ev": "Registros de avaliação",
        "ref": "APO10",
        "p": 1
      }
    ]
  },
  {
    "id": "D0203",
    "cod": "D02.03",
    "d": "D02",
    "t": "Competências",
    "q": "Os profissionais estão preparados para utilizar e gerenciar a tecnologia?",
    "reqs": [
      {
        "k": "r1",
        "cod": "D02.03.01",
        "t": "Competências necessárias identificadas",
        "ev": "Matriz ou descrição de funções",
        "ref": "APO07",
        "p": 1
      },
      {
        "k": "r2",
        "cod": "D02.03.02",
        "t": "Capacitação realizada",
        "ev": "Registros de treinamento",
        "ref": "APO07",
        "p": 1
      }
    ]
  },
  {
    "id": "D0204",
    "cod": "D02.04",
    "d": "D02",
    "t": "Recursos",
    "q": "A empresa planeja os recursos tecnológicos necessários ao crescimento?",
    "reqs": [
      {
        "k": "r1",
        "cod": "D02.04.01",
        "t": "Necessidades de recursos identificadas",
        "ev": "Levantamento de necessidades",
        "ref": "EDM04",
        "p": 1
      },
      {
        "k": "r2",
        "cod": "D02.04.02",
        "t": "Recursos planejados conforme prioridades",
        "ev": "Plano de recursos",
        "ref": "EDM04",
        "p": 1
      }
    ]
  },
  {
    "id": "D0301",
    "cod": "D03.01",
    "d": "D03",
    "t": "Gestão de riscos",
    "q": "A empresa conhece os riscos tecnológicos que podem comprometer seu funcionamento?",
    "reqs": [
      {
        "k": "r1",
        "cod": "D03.01.01",
        "t": "Riscos tecnológicos identificados",
        "ev": "Inventário de riscos",
        "ref": "APO12 / NIST ID.RA",
        "p": 2
      },
      {
        "k": "r2",
        "cod": "D03.01.02",
        "t": "Tratamento e responsáveis definidos",
        "ev": "Plano de tratamento",
        "ref": "APO12 / NIST ID.RA",
        "p": 2
      }
    ]
  },
  {
    "id": "D0302",
    "cod": "D03.02",
    "d": "D03",
    "t": "Políticas",
    "q": "Existem regras para utilização dos recursos tecnológicos?",
    "reqs": [
      {
        "k": "r1",
        "cod": "D03.02.01",
        "t": "Regras de uso definidas",
        "ev": "Políticas ou orientações",
        "ref": "APO01 / NIST GV.PO",
        "p": 1
      },
      {
        "k": "r2",
        "cod": "D03.02.02",
        "t": "Regras comunicadas e aplicadas",
        "ev": "Registros de comunicação e verificação",
        "ref": "APO01 / NIST GV.PO",
        "p": 1
      }
    ]
  },
  {
    "id": "D0303",
    "cod": "D03.03",
    "d": "D03",
    "t": "Conformidade",
    "q": "A empresa acompanha as obrigações legais relacionadas à tecnologia e informações?",
    "reqs": [
      {
        "k": "r1",
        "cod": "D03.03.01",
        "t": "Obrigações aplicáveis identificadas",
        "ev": "Registro de obrigações",
        "ref": "MEA03",
        "p": 2
      },
      {
        "k": "r2",
        "cod": "D03.03.02",
        "t": "Atendimento acompanhado",
        "ev": "Evidências de revisão e ações",
        "ref": "MEA03",
        "p": 2
      }
    ]
  },
  {
    "id": "D0304",
    "cod": "D03.04",
    "d": "D03",
    "t": "Controles",
    "q": "A empresa verifica se seus controles tecnológicos funcionam?",
    "reqs": [
      {
        "k": "r1",
        "cod": "D03.04.01",
        "t": "Controles revisados",
        "ev": "Registros de verificações",
        "ref": "MEA02",
        "p": 1
      },
      {
        "k": "r2",
        "cod": "D03.04.02",
        "t": "Falhas tratadas",
        "ev": "Ações corretivas",
        "ref": "MEA02",
        "p": 1
      }
    ]
  },
  {
    "id": "D0401",
    "cod": "D04.01",
    "d": "D04",
    "t": "Ativos",
    "q": "A empresa controla seus equipamentos e softwares?",
    "reqs": [
      {
        "k": "r1",
        "cod": "D04.01.01",
        "t": "Equipamentos inventariados",
        "ev": "Inventário de hardware",
        "ref": "BAI09 / CIS 1 e 2",
        "p": 1
      },
      {
        "k": "r2",
        "cod": "D04.01.02",
        "t": "Softwares inventariados",
        "ev": "Inventário de software",
        "ref": "BAI09 / CIS 1 e 2",
        "p": 1
      }
    ]
  },
  {
    "id": "D0402",
    "cod": "D04.02",
    "d": "D04",
    "t": "Infraestrutura",
    "q": "A infraestrutura atende às necessidades da operação?",
    "reqs": [
      {
        "k": "r1",
        "cod": "D04.02.01",
        "t": "Infraestrutura e rede documentadas",
        "ev": "Diagrama ou inventário",
        "ref": "BAI10 / CIS 12",
        "p": 1
      },
      {
        "k": "r2",
        "cod": "D04.02.02",
        "t": "Conectividade e configuração verificadas",
        "ev": "Testes e configurações",
        "ref": "BAI10 / CIS 12",
        "p": 1
      }
    ]
  },
  {
    "id": "D0403",
    "cod": "D04.03",
    "d": "D04",
    "t": "Sistemas",
    "q": "Os sistemas atendem aos processos empresariais?",
    "reqs": [
      {
        "k": "r1",
        "cod": "D04.03.01",
        "t": "Sistemas e responsáveis identificados",
        "ev": "Cadastro de sistemas",
        "ref": "BAI03 / BAI09",
        "p": 1
      },
      {
        "k": "r2",
        "cod": "D04.03.02",
        "t": "Adequação funcional avaliada",
        "ev": "Registros de demandas e avaliação",
        "ref": "BAI03 / BAI09",
        "p": 1
      }
    ]
  },
  {
    "id": "D0404",
    "cod": "D04.04",
    "d": "D04",
    "t": "Capacidade",
    "q": "A empresa planeja atualização e ampliação da infraestrutura?",
    "reqs": [
      {
        "k": "r1",
        "cod": "D04.04.01",
        "t": "Capacidade e obsolescência avaliadas",
        "ev": "Inventário e medições",
        "ref": "BAI04 / BAI09",
        "p": 1
      },
      {
        "k": "r2",
        "cod": "D04.04.02",
        "t": "Atualizações planejadas",
        "ev": "Plano de renovação",
        "ref": "BAI04 / BAI09",
        "p": 1
      }
    ]
  },
  {
    "id": "D0501",
    "cod": "D05.01",
    "d": "D05",
    "t": "Serviços e suporte",
    "q": "Existe processo organizado de atendimento às demandas de TI?",
    "reqs": [
      {
        "k": "r1",
        "cod": "D05.01.01",
        "t": "Canal e responsabilidades de suporte definidos",
        "ev": "Fluxo de atendimento",
        "ref": "APO09 / DSS02",
        "p": 1
      },
      {
        "k": "r2",
        "cod": "D05.01.02",
        "t": "Demandas registradas e acompanhadas",
        "ev": "Chamados",
        "ref": "APO09 / DSS02",
        "p": 1
      }
    ]
  },
  {
    "id": "D0502",
    "cod": "D05.02",
    "d": "D05",
    "t": "Incidentes e problemas",
    "q": "Os problemas são tratados para evitar recorrências?",
    "reqs": [
      {
        "k": "r1",
        "cod": "D05.02.01",
        "t": "Incidentes registrados e tratados",
        "ev": "Histórico de ocorrências",
        "ref": "DSS02 / DSS03",
        "p": 1
      },
      {
        "k": "r2",
        "cod": "D05.02.02",
        "t": "Causas recorrentes analisadas",
        "ev": "Registros de análise e correção",
        "ref": "DSS02 / DSS03",
        "p": 1
      }
    ]
  },
  {
    "id": "D0503",
    "cod": "D05.03",
    "d": "D05",
    "t": "Mudanças",
    "q": "As alterações tecnológicas são planejadas e controladas?",
    "reqs": [
      {
        "k": "r1",
        "cod": "D05.03.01",
        "t": "Mudanças avaliadas e aprovadas",
        "ev": "Registros de autorização",
        "ref": "BAI06",
        "p": 1
      },
      {
        "k": "r2",
        "cod": "D05.03.02",
        "t": "Testes e reversão considerados",
        "ev": "Registros de execução",
        "ref": "BAI06",
        "p": 1
      }
    ]
  },
  {
    "id": "D0504",
    "cod": "D05.04",
    "d": "D05",
    "t": "Disponibilidade",
    "q": "A disponibilidade e o desempenho são acompanhados?",
    "reqs": [
      {
        "k": "r1",
        "cod": "D05.04.01",
        "t": "Recursos críticos monitorados",
        "ev": "Registros de monitoramento",
        "ref": "DSS01 / BAI04",
        "p": 1
      },
      {
        "k": "r2",
        "cod": "D05.04.02",
        "t": "Falhas de desempenho tratadas",
        "ev": "Alertas e ações",
        "ref": "DSS01 / BAI04",
        "p": 1
      }
    ]
  },
  {
    "id": "D0601",
    "cod": "D06.01",
    "d": "D06",
    "t": "Segurança",
    "q": "A empresa protege suas informações contra ameaças?",
    "reqs": [
      {
        "k": "r1",
        "cod": "D06.01.01",
        "t": "Diretrizes de proteção definidas",
        "ev": "Políticas e responsabilidades",
        "ref": "APO13 / DSS05",
        "p": 2
      },
      {
        "k": "r2",
        "cod": "D06.01.02",
        "t": "Controles de proteção ativos",
        "ev": "Configurações e registros",
        "ref": "APO13 / DSS05",
        "p": 2
      }
    ]
  },
  {
    "id": "D0602",
    "cod": "D06.02",
    "d": "D06",
    "t": "Acessos e vulnerabilidades",
    "q": "Os acessos e as vulnerabilidades são controlados?",
    "reqs": [
      {
        "k": "r1",
        "cod": "D06.02.01",
        "t": "Contas e permissões controladas",
        "ev": "Lista de contas e revisões",
        "ref": "CIS 5, 6 e 7",
        "p": 2
      },
      {
        "k": "r2",
        "cod": "D06.02.02",
        "t": "Vulnerabilidades identificadas e corrigidas",
        "ev": "Registros de atualizações e correções",
        "ref": "CIS 5, 6 e 7",
        "p": 2
      }
    ]
  },
  {
    "id": "D0603",
    "cod": "D06.03",
    "d": "D06",
    "t": "Monitoramento e resposta",
    "q": "A empresa identifica e responde a incidentes de segurança?",
    "reqs": [
      {
        "k": "r1",
        "cod": "D06.03.01",
        "t": "Eventos de segurança monitorados",
        "ev": "Alertas e logs",
        "ref": "NIST DE.CM / RS.MA",
        "p": 2
      },
      {
        "k": "r2",
        "cod": "D06.03.02",
        "t": "Resposta a incidentes definida e executável",
        "ev": "Procedimentos e registros",
        "ref": "NIST DE.CM / RS.MA",
        "p": 2
      }
    ]
  },
  {
    "id": "D0604",
    "cod": "D06.04",
    "d": "D06",
    "t": "Backup e continuidade",
    "q": "A empresa consegue recuperar informações e restabelecer a operação?",
    "reqs": [
      {
        "k": "r1",
        "cod": "D06.04.01",
        "t": "Processo de backup definido",
        "ev": "Procedimento de backup",
        "ref": "DSS04 / CIS 11 / NIST PR.DS-11",
        "p": 1
      },
      {
        "k": "r2",
        "cod": "D06.04.02",
        "t": "Backups automatizados",
        "ev": "Configurações e registros",
        "ref": "DSS04 / CIS 11 / NIST PR.DS-11",
        "p": 2
      },
      {
        "k": "r3",
        "cod": "D06.04.03",
        "t": "Cópias protegidas",
        "ev": "Configurações de proteção",
        "ref": "DSS04 / CIS 11 / NIST PR.DS-11",
        "p": 2
      },
      {
        "k": "r4",
        "cod": "D06.04.04",
        "t": "Cópias isoladas",
        "ev": "Configurações de armazenamento",
        "ref": "DSS04 / CIS 11 / NIST PR.DS-11",
        "p": 2
      },
      {
        "k": "r5",
        "cod": "D06.04.05",
        "t": "Testes de restauração realizados",
        "ev": "Resultados de testes",
        "ref": "DSS04 / CIS 11 / NIST PR.DS-11",
        "p": 2
      },
      {
        "k": "r6",
        "cod": "D06.04.06",
        "t": "Procedimento de continuidade definido",
        "ev": "Plano de recuperação",
        "ref": "DSS04 / CIS 11 / NIST PR.DS-11",
        "p": 2
      }
    ]
  },
  {
    "id": "D0701",
    "cod": "D07.01",
    "d": "D07",
    "t": "Governança dos dados",
    "q": "As informações são organizadas, confiáveis e atualizadas?",
    "reqs": [
      {
        "k": "r1",
        "cod": "D07.01.01",
        "t": "Responsabilidades sobre dados definidas",
        "ev": "Registros de responsáveis",
        "ref": "APO14",
        "p": 1
      },
      {
        "k": "r2",
        "cod": "D07.01.02",
        "t": "Qualidade dos dados verificada",
        "ev": "Regras e verificações",
        "ref": "APO14",
        "p": 1
      }
    ]
  },
  {
    "id": "D0702",
    "cod": "D07.02",
    "d": "D07",
    "t": "Integração",
    "q": "Os sistemas compartilham informações sem retrabalho ou duplicidade?",
    "reqs": [
      {
        "k": "r1",
        "cod": "D07.02.01",
        "t": "Fluxos de dados identificados",
        "ev": "Mapa de integrações",
        "ref": "APO03 / APO14",
        "p": 1
      },
      {
        "k": "r2",
        "cod": "D07.02.02",
        "t": "Consistência das transferências verificada",
        "ev": "Registros de conciliação",
        "ref": "APO03 / APO14",
        "p": 1
      }
    ]
  },
  {
    "id": "D0703",
    "cod": "D07.03",
    "d": "D07",
    "t": "Inteligência",
    "q": "A empresa transforma dados em informações gerenciais?",
    "reqs": [
      {
        "k": "r1",
        "cod": "D07.03.01",
        "t": "Necessidades de informação identificadas",
        "ev": "Lista de indicadores",
        "ref": "APO14 / EDM02",
        "p": 1
      },
      {
        "k": "r2",
        "cod": "D07.03.02",
        "t": "Relatórios gerenciais disponibilizados",
        "ev": "Relatórios ou dashboards",
        "ref": "APO14 / EDM02",
        "p": 1
      }
    ]
  },
  {
    "id": "D0704",
    "cod": "D07.04",
    "d": "D07",
    "t": "Decisões",
    "q": "As decisões são fundamentadas em dados e indicadores?",
    "reqs": [
      {
        "k": "r1",
        "cod": "D07.04.01",
        "t": "Indicadores usados nas decisões",
        "ev": "Atas ou registros gerenciais",
        "ref": "MEA01 / EDM05",
        "p": 1
      },
      {
        "k": "r2",
        "cod": "D07.04.02",
        "t": "Resultados das decisões acompanhados",
        "ev": "Histórico de acompanhamento",
        "ref": "MEA01 / EDM05",
        "p": 1
      }
    ]
  },
  {
    "id": "D0801",
    "cod": "D08.01",
    "d": "D08",
    "t": "Digitalização",
    "q": "A empresa usa tecnologia para simplificar processos?",
    "reqs": [
      {
        "k": "r1",
        "cod": "D08.01.01",
        "t": "Processos candidatos identificados",
        "ev": "Mapeamento de processos",
        "ref": "APO04 / BAI03",
        "p": 1
      },
      {
        "k": "r2",
        "cod": "D08.01.02",
        "t": "Digitalização implementada conforme necessidade",
        "ev": "Fluxos e registros digitais",
        "ref": "APO04 / BAI03",
        "p": 1
      }
    ]
  },
  {
    "id": "D0802",
    "cod": "D08.02",
    "d": "D08",
    "t": "Automação",
    "q": "A empresa automatiza tarefas repetitivas para aumentar produtividade?",
    "reqs": [
      {
        "k": "r1",
        "cod": "D08.02.01",
        "t": "Oportunidades de automação avaliadas",
        "ev": "Levantamento de tarefas",
        "ref": "APO04 / EDM02",
        "p": 1
      },
      {
        "k": "r2",
        "cod": "D08.02.02",
        "t": "Automações e benefícios verificados",
        "ev": "Registros de execução e ganhos",
        "ref": "APO04 / EDM02",
        "p": 1
      }
    ]
  },
  {
    "id": "D0803",
    "cod": "D08.03",
    "d": "D08",
    "t": "Inovação",
    "q": "A empresa avalia tecnologias que contribuam para seu desenvolvimento?",
    "reqs": [
      {
        "k": "r1",
        "cod": "D08.03.01",
        "t": "Oportunidades tecnológicas identificadas",
        "ev": "Registro de oportunidades",
        "ref": "APO04",
        "p": 1
      },
      {
        "k": "r2",
        "cod": "D08.03.02",
        "t": "Viabilidade avaliada",
        "ev": "Estudos ou pilotos",
        "ref": "APO04",
        "p": 1
      }
    ]
  },
  {
    "id": "D0804",
    "cod": "D08.04",
    "d": "D08",
    "t": "Evolução",
    "q": "Existe planejamento de evolução tecnológica do negócio?",
    "reqs": [
      {
        "k": "r1",
        "cod": "D08.04.01",
        "t": "Iniciativas de evolução priorizadas",
        "ev": "Roadmap",
        "ref": "APO02 / BAI05 / MEA01",
        "p": 1
      },
      {
        "k": "r2",
        "cod": "D08.04.02",
        "t": "Progresso e melhorias acompanhados",
        "ev": "Registros de revisão",
        "ref": "APO02 / BAI05 / MEA01",
        "p": 1
      }
    ]
  }
]

export const LEV_CRIT_POR_ID = Object.fromEntries(LEV_CRITS.map((c) => [c.id, c]))
export const LEV_TOTAL_REQ = LEV_CRITS.reduce((a, c) => a + c.reqs.length, 0)

// Chaves gravadas em `r` de cada documento lev/{critério}: c_resp, c_obs, c_val (pergunta central) e, por requisito, r#_e (evidência) e r#_j (justificativa).
// As notas (0 a 5, NA, NV) ficam em `n` (chave r#) e só a equipe SAN grava.
export function levChaves(c) {
  const ks = [
    { key: 'c_resp', max: 10, nome: `${c.cod} ${c.t}: pergunta central`, opc: LEV_RESP },
    { key: 'c_obs', max: 2000, nome: `${c.cod} ${c.t}: observação` },
    { key: 'c_val', max: 1, nome: `${c.cod} ${c.t}: validar com a SAN`, flag: true },
  ]
  c.reqs.forEach((r) => {
    ks.push({ key: `${r.k}_e`, max: 10, nome: `${r.cod} ${r.t}: evidência`, opc: LEV_EVID })
    ks.push({ key: `${r.k}_j`, max: 2000, nome: `${r.cod} ${r.t}: justificativa` })
  })
  return ks
}
