// =====================================================================
// TEXTOS DA PÁGINA "COMO FUNCIONA" (/como-funciona/)
// =====================================================================
// PENDÊNCIAS ANTES DE PUBLICAR (não aparecem na página):
// [CONFIRMAR COM JOCA] servidores nos EUA: texto final só depois da validação do advogado de LGPD.
// [CONFIRMAR COM JOCA] quais modelos estão em uso hoje (etapa 1 do treino).
// [CONFIRMAR COM JOCA] processo de anonimização antes do treino.
// [CONFIRMAR COM JOCA] se a separação por cliente é por conta, pasta ou ambiente na Stac.
// [CONFIRMAR COM JOCA] prazo de exclusão e o que acontece com o que já entrou no treino.
// =====================================================================

export const comoFunciona = {
  rotulo: "Como funciona a Seiva",
  titulo: "Infraestrutura e inteligência artificial",
  resumo: [
    "A Seiva usa modelos de IA abertos rodando em capacidade de computação reservada para a Seiva, sem dividir fila com outras empresas.",
    "Os modelos são ajustados para uma tarefa só: ler demonstrativos e guias, classificar glosas e redigir recursos administrativos.",
    "A IA prepara o trabalho. Uma pessoa da equipe revisa tudo antes de qualquer recurso sair, e casos clínicos só seguem com médico com CRM.",
  ],

  porque: {
    id: "modelos-abertos",
    menu: "Modelos abertos",
    titulo: "Por que modelos abertos em capacidade reservada",
    intro: "Quando uma clínica usa um serviço comum de IA, os dados passam por um modelo que pertence a outra empresa, em uma estrutura compartilhada por milhares de clientes. A Seiva escolheu outro caminho, por três motivos:",
    itens: [
      { titulo: "Controle", texto: "Os modelos que usamos são abertos. Sabemos qual modelo roda, qual versão está em produção e quando ela muda. Nada muda sem a gente decidir." },
      { titulo: "Especialização", texto: "Um modelo aberto pode ser ajustado para o trabalho de glosa. Um modelo genérico sabe um pouco de tudo. O nosso precisa saber muito bem uma coisa: por que o plano recusou e o que prova que a cobrança estava certa." },
      { titulo: "Previsibilidade", texto: "A capacidade é reservada. O processamento das guias da sua clínica não espera na fila de outros clientes." },
    ],
  },

  stac: {
    id: "onde-roda",
    menu: "Onde roda",
    titulo: "Onde roda: Stac",
    // o link entra entre parênteses depois de "Stac"
    introAntes: "A infraestrutura de IA da Seiva é operada pela Stac",
    link: { label: "trystac.com", href: "https://trystac.com" },
    introDepois: ", empresa especializada em rodar modelos abertos em produção. Na prática:",
    itens: [
      { titulo: "Capacidade dedicada", texto: "Segundo a Stac, os modelos rodam “em capacidade reservada, sem dividir fila com outros clientes”." },
      { titulo: "Ambiente isolado por conta", texto: "A política de privacidade da Stac diz que o conteúdo enviado “é processado no contexto isolado da sua conta”." },
      { titulo: "Sem treino escondido", texto: "A mesma política diz que esse conteúdo não é usado para treinar ou melhorar modelos de IA, exceto quando o próprio cliente pede o ajuste fino. Nesse caso, o modelo ajustado fica só na conta de quem pediu." },
      { titulo: "Registro de uso", texto: "Cada requisição fica registrada, o que permite auditar quem usou a IA, quando e como." },
      { titulo: "Proteção técnica", texto: "A Stac declara criptografia em trânsito e em repouso e acesso interno restrito e registrado." },
      { titulo: "O modelo é nosso", texto: "O que a Seiva treina na Stac pertence à Seiva e pode ser levado para outra infraestrutura." },
    ],
    servidores: {
      titulo: "Onde ficam os servidores",
      // [CONFIRMAR COM JOCA] texto final só depois da validação do advogado de LGPD
      texto: "Hoje a Stac opera em servidores nos Estados Unidos, por meio de fornecedores de infraestrutura contratados por ela. Isso significa transferência internacional de dados, que a Seiva trata conforme a LGPD.",
    },
  },

  treino: {
    id: "treino",
    menu: "Treino dos modelos",
    titulo: "Como os modelos são treinados e melhorados",
    intro: "O treino acontece em quatro etapas. Nenhuma delas coloca um modelo novo em uso sem antes provar que ele é melhor que o anterior.",
    etapas: [
      {
        titulo: "Escolha do modelo base",
        // [CONFIRMAR COM JOCA] quais modelos estão em uso hoje
        texto: "Testamos modelos abertos nas tarefas reais da Seiva (ler um demonstrativo, achar o código da glosa, conferir a guia, redigir o recurso) e escolhemos o que acerta mais em cada tarefa. Pode haver um modelo diferente para cada etapa.",
      },
      {
        titulo: "Ajuste fino com dados da operação",
        texto: "O ajuste fino ensina o modelo a fazer o trabalho do jeito que a nossa equipe faz. O material de treino vem do próprio trabalho de revisão:",
        lista: [
          "o motivo da glosa informado pelo plano;",
          "a classificação que o revisor humano confirmou ou corrigiu;",
          "a regra do contrato ou da norma que sustentou o recurso;",
          "o texto final do recurso, depois da revisão humana;",
          "o resultado: o plano pagou, pagou em parte ou manteve a glosa.",
        ],
        destaque: "Cada correção feita por uma pessoa vira exemplo de como fazer certo. É assim que o modelo melhora com o uso.",
      },
      {
        titulo: "Avaliação antes de entrar em produção",
        texto: "Antes de trocar o modelo em uso, comparamos o novo com o atual em um conjunto de casos já resolvidos que o modelo nunca viu no treino. Se o novo não acerta mais, ele não entra.",
      },
      {
        titulo: "Acompanhamento em produção",
        texto: "Medimos o tempo todo: quantas classificações o revisor precisou corrigir, quantos recursos foram aceitos pelo plano e quanto tempo levou cada caso.",
      },
    ],
  },

  dadosTreino: {
    id: "dados-no-treino",
    menu: "O que entra no treino",
    titulo: "O que entra e o que não entra no treino",
    entra: {
      titulo: "Entra",
      condicao: "Somente com autorização escrita da clínica",
      itens: [
        "Dados administrativos da glosa: código e motivo, tipo de guia, procedimento, valores, regra contratual aplicada, resultado do recurso.",
        "Textos de recurso já revisados, com dados de paciente removidos.",
      ],
    },
    naoEntra: {
      titulo: "Não entra",
      itens: [
        // [CONFIRMAR COM JOCA] processo de anonimização antes do treino
        "Nome, CPF, carteirinha ou qualquer dado que identifique o paciente.",
        "Prontuário e informação clínica do paciente.",
        "Dados de uma clínica que não autorizou o uso para treino.",
      ],
    },
    // [CONFIRMAR COM JOCA] se a separação é por conta, pasta ou ambiente na Stac
    isolado: {
      titulo: "Isolado por cliente",
      texto: "Documentos, guias, demonstrativos e a lista de glosas de cada clínica ficam separados e só são usados no trabalho daquela clínica.",
    },
  },

  dadosClinica: {
    id: "seus-dados",
    menu: "Dados da sua clínica",
    titulo: "O que acontece com os dados da sua clínica",
    itens: [
      { titulo: "Quem manda nos dados é a clínica", texto: "Pela LGPD, a clínica é a controladora dos dados e a Seiva é a operadora: tratamos os dados só para prestar o serviço contratado e seguindo as instruções da clínica." },
      { titulo: "No piloto, a clínica escolhe o que enviar", texto: "Demonstrativos e guias são exportados para uma pasta segura. Prontuário só é pedido quando um caso específico exigir." },
      { titulo: "Só leitura no diagnóstico", texto: "No diagnóstico gratuito, a Seiva apenas lê os documentos para identificar erros administrativos." },
      // [CONFIRMAR COM JOCA] prazo de exclusão e o que acontece com o que já entrou no treino
      { titulo: "Fim do contrato", texto: "Ao fim do contrato, os dados da clínica são devolvidos ou apagados, conforme combinado em contrato." },
    ],
  },

  humano: {
    id: "humano",
    menu: "Onde entra o humano",
    titulo: "Onde entra o humano",
    intro: "A IA da Seiva é ferramenta de apoio. Ela não decide nada sozinha.",
    etapas: [
      { quem: "IA", titulo: "A IA lê e organiza", texto: "Extrai dados das guias e demonstrativos e agrupa as glosas por motivo." },
      { quem: "IA", titulo: "A IA sugere", texto: "Propõe a classificação da glosa e um rascunho de recurso." },
      { quem: "Equipe", titulo: "Uma pessoa revisa", texto: "Todo recurso é conferido por alguém da equipe antes de ser enviado." },
      { quem: "Médico", titulo: "Caso clínico vai para médico", texto: "Quando a glosa depende de justificativa médica, o caso só segue com análise e assinatura de médico com CRM. A IA não faz avaliação clínica." },
    ],
  },
};
