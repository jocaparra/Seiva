// =====================================================================
// SEIVA: TODO O CONTEÚDO EDITÁVEL DA PÁGINA FICA AQUI.
// Troque textos, links de vídeo, imagens e logos sem mexer nos componentes.
// Tudo que está marcado com [TROCAR] precisa ser preenchido por você.
// =====================================================================

export const content = {
  site: {
    name: "Seiva",
    logo: "/logo.svg", // [TROCAR] por /logo.png quando enviar a logo oficial (coloque o arquivo na pasta public)
    logoEscuro: "/logo-branco.svg", // a mesma árvore em branco, para o modo escuro
    logoAlt: "Logo da Seiva, uma árvore em três camadas",
    year: 2026,
    // Todos os botões "Falar com a nossa equipe" abrem este WhatsApp (DDI 55 + DDD + número, só dígitos).
    whatsapp: "5519999560806",
    whatsappMensagem: "Olá! Vim pelo site da Seiva e gostaria de falar com a equipe.",
  },

  cta: "Falar com a nossa equipe",

  // FORMULÁRIO GUARDADO (sem uso: o contato é só pelo WhatsApp).
  // Para ligar o formulário: cole aqui o endereço do app da Web do Google (script em google-apps-script/formulario.gs).
  // Se ficar vazio, o envio é apenas simulado e os dados aparecem no console do navegador.
  form: {
    endpoint: "https://script.google.com/macros/s/AKfycbzMrikKokNNLf3sTcElrvYkjgfAtI0cq5cWnQoG8_O3iaVqZADZZSQg5VQJ-sxMS99Thw/exec",
    title: "Fale com a nossa equipe",
    intro: "Conte um pouco sobre a sua operação. Respondemos em até um dia útil.",
    fields: {
      name: "Nome",
      org: "Clínica ou hospital",
      email: "Email",
      whatsapp: "WhatsApp",
      revenue: "Faturamento mensal aproximado com planos de saúde",
      question: "Quer nos contar algo ou tirar uma dúvida? (opcional)",
    },
    revenueOptions: [
      "Selecione uma faixa",
      "Até R$ 100 mil",
      "De R$ 100 mil a R$ 500 mil",
      "De R$ 500 mil a R$ 1 milhão",
      "De R$ 1 milhão a R$ 5 milhões",
      "Acima de R$ 5 milhões",
    ],
    submit: "Enviar",
    sending: "Enviando...",
    successTitle: "Mensagem enviada",
    successText: "Obrigado! A nossa equipe vai entrar em contato em breve pelo WhatsApp ou pelo email informado.",
    close: "Fechar",
    error: "Não foi possível enviar agora. Tente novamente em instantes.",
  },

  nav: [
    { label: "Como funciona", href: "#como-funciona" },
    { label: "Segurança", href: "#seguranca" },
    { label: "Perguntas", href: "#perguntas" },
  ],
  menu: { abrir: "Abrir menu", titulo: "Menu", principal: "Principal", pular: "Ir para o conteúdo", tema: { rotulo: "Trocar tema", claro: "Claro", escuro: "Escuro", sistema: "Sistema" } },

  // Títulos em duas partes: a primeira aparece escura, a segunda cinza.
  hero: {
    title: ["Você cuida dos pacientes.", "A Seiva cuida das glosas."],
    subtitle: "Preparamos os recursos das suas glosas, uma pessoa revisa, e você só paga sobre o que o convênio pagar.",
    secundario: { label: "Ver como funciona", href: "#como-funciona" },
  },

  // BLOCO GUARDADO: para os apoiadores voltarem ao hero, abaixo do botão, mude "visivel" para true.
  logos: {
    visivel: false,
    title: "Quem apoia a Seiva",
    // Aparecem no hero, abaixo do botão. Use PNG branco com fundo transparente em public/logos.
    // "size" é a altura de cada logo, ajustada para que tenham o mesmo peso visual.
    items: [
      { name: "NVIDIA", src: "/logos/nvidia.png", size: "h-[18px] md:h-[26px]" },
      { name: "Baseten", src: "/logos/baseten.png", size: "h-5 md:h-7" },
      { name: "OpenAI", src: "/logos/openai.png", size: "h-[22px] md:h-8" },
      // [TROCAR] logos de clínicas e hospitais clientes, quando houver autorização para usar
    ],
  },

  janela: {
    titulo: "Glosas para analisar",
    selo: "Exemplo com dados fictícios",
    colunas: ["Guia", "Valor", "Situação", "Prazo"],
    // Dados fictícios. "tom" define a cor do selo: "acao", "alerta" ou "medico".
    linhas: [
      { guia: "EXEMPLO-001", valor: "R$ 180,00", situacao: "Recorrer", tom: "acao", prazo: "05/01/2027" },
      { guia: "EXEMPLO-002", valor: "R$ 95,50", situacao: "Falta documento", tom: "alerta", prazo: "12/01/2027" },
      { guia: "EXEMPLO-003", valor: "R$ 420,00", situacao: "Revisão médica", tom: "medico", prazo: "12/01/2027" },
    ],
  },

  value: {
    id: "demonstracao",
    title: ["Uma equipe de glosas que trabalha por você,", "e não um software para você operar."],
    legenda: "Exemplo com dados fictícios",
    video: {
      src: "/media/seiva-demo.mp4",
      poster: "/media/seiva-demo-poster.jpg",
      // lidos por leitores de tela na área de clique do vídeo
      ligarSom: "Assistir ao vídeo com som",
      desligarSom: "Desligar o som do vídeo",
      descricao: "Vídeo: como a Seiva trabalha as glosas",
    },
  },

  journey: {
    id: "como-funciona",
    title: ["Como funciona.", "Do diagnóstico ao resultado."],
    legenda: "Desenho ilustrativo",
    topicos: "Etapas", // nome da lista lateral para leitores de tela
    steps: [
      {
        title: "Diagnóstico gratuito",
        topico: "Diagnóstico",
        art: "diagnostico",
        // mostra uma tabela (com os dados de "janela") no lugar do desenho
        tabela: {
          total: "Total em análise", // a soma é calculada a partir das linhas
          legenda: "Exemplo com dados fictícios",
          rolagem: "Lista de glosas de exemplo, role para ver mais",
          // linhas além das três da janela do topo (todas fictícias)
          linhas: [
            { guia: "EXEMPLO-004", situacao: "Recorrer", valor: "R$ 150,00" },
            { guia: "EXEMPLO-005", situacao: "Falta documento", valor: "R$ 210,00" },
            { guia: "EXEMPLO-006", situacao: "Recorrer", valor: "R$ 75,00" },
            { guia: "EXEMPLO-007", situacao: "Revisão médica", valor: "R$ 360,00" },
            { guia: "EXEMPLO-008", situacao: "Recorrer", valor: "R$ 130,00" },
            { guia: "EXEMPLO-009", situacao: "Falta documento", valor: "R$ 88,00" },
            { guia: "EXEMPLO-010", situacao: "Recorrer", valor: "R$ 240,00" },
          ],
        },
        text: "Analisamos o seu histórico de glosas e mostramos o que foi glosado, por quê e o que vale recorrer.",
        alt: "Tabela de exemplo com as glosas encontradas no diagnóstico",
      },
      {
        title: "Recursos das glosas dentro do prazo",
        topico: "Recursos",
        art: "recuperacao",
        // mostra uma tabela de recursos no lugar do desenho (dados fictícios)
        recursos: {
          legenda: "Exemplo com dados fictícios. Os números escondem a identidade das glosas.",
          colunas: { status: "Status", glosa: "Glosa", valor: "Valor" },
          busca: "Filtrar glosas...",
          botaoColunas: "Colunas",
          vazio: "Nenhum resultado.",
          anterior: "Anterior",
          proxima: "Próxima",
          selecionarTudo: "Selecionar tudo",
          selecionar: "Selecionar glosa",
          selecionadas: (n, total) => `${n} de ${total} linha(s) selecionada(s)`,
          acoes: "Ações",
          copiar: "Copiar número da glosa",
          outrasAcoes: ["Ver detalhes da glosa", "Ver o recurso"],
          // números sorteados e mascarados, sem nome de paciente, clínica ou convênio
          linhas: [
            { status: "Sucesso", tom: "sucesso", glosa: "••••-2470", valor: "R$ 316,00" },
            { status: "Sucesso", tom: "sucesso", glosa: "••••-9771", valor: "R$ 242,00" },
            { status: "Em andamento", tom: "andamento", glosa: "••••-2556", valor: "R$ 837,00" },
            { status: "Pendente", tom: "pendente", glosa: "••••-5751", valor: "R$ 874,00" },
            { status: "Negado", tom: "negado", glosa: "••••-7339", valor: "R$ 721,00" },
            { status: "Em andamento", tom: "andamento", glosa: "••••-5814", valor: "R$ 180,00" },
            { status: "Sucesso", tom: "sucesso", glosa: "••••-4709", valor: "R$ 95,50" },
            { status: "Pendente", tom: "pendente", glosa: "••••-6795", valor: "R$ 420,00" },
            { status: "Em andamento", tom: "andamento", glosa: "••••-1254", valor: "R$ 150,00" },
            { status: "Sucesso", tom: "sucesso", glosa: "••••-3674", valor: "R$ 130,00" },
          ],
        },
        text: "Preparamos os recursos das glosas que ainda estão no prazo do contrato. Uma pessoa revisa cada um, e o envio segue pelo canal do convênio, com a sua autorização.",
        alt: "Tabela de exemplo com o andamento dos recursos",
      },
      {
        title: "Acompanhamento das novas glosas",
        topico: "Acompanhamento",
        espera: "Aguardando o pagamento do convênio", // mostrado com um ícone girando
        esperaValor: "R$ 1.000,00", // valor fictício, só para ilustrar
        esperaLegenda: "Desenho ilustrativo com valor fictício",
        art: "operacao",
        text: "Cuidamos das glosas novas conforme elas chegam, acompanhamos os prazos e conferimos o que o convênio pagou.",
        alt: "Ilustração do ciclo: a glosa chega, a IA analisa, uma pessoa revisa e o plano responde",
      },
      {
        title: "Prevenção e relatórios",
        topico: "Prevenção",
        art: "prevencao",
        // mostra um gráfico no lugar do desenho. NÚMEROS FICTÍCIOS: troque só por resultado medido.
        grafico: {
          titulo: "Quantidade de glosas por mês",
          selo: "Simulação ilustrativa, não é resultado medido",
          legenda: "Números fictícios, só para mostrar a ideia",
          sem: "Sem a Seiva",
          com: "Com a Seiva",
          mes: "Mês",
          periodo: "Período mostrado",
          periodos: [{ meses: 12, label: "12 meses" }, { meses: 6, label: "6 meses" }, { meses: 3, label: "3 meses" }],
          dados: [
            { sem: 100, com: 100 },
            { sem: 104, com: 92 },
            { sem: 98, com: 85 },
            { sem: 102, com: 78 },
            { sem: 101, com: 70 },
            { sem: 105, com: 64 },
            { sem: 99, com: 58 },
            { sem: 103, com: 53 },
            { sem: 100, com: 49 },
            { sem: 104, com: 46 },
            { sem: 102, com: 44 },
            { sem: 101, com: 42 },
          ],
        },
        text: "Mostramos por que as glosas acontecem e o que mudar no faturamento para que aconteçam menos.",
        alt: "Simulação: quantidade de glosas por mês sem a Seiva fica estável e com a Seiva cai",
      },
    ],
  },

  revisao: {
    id: "quem-revisa",
    title: ["A IA prepara.", "Uma pessoa revisa."],
    itens: [
      { icone: "ia", titulo: "O que a IA faz", texto: "Lê os demonstrativos e as guias, identifica o motivo de cada glosa e prepara o recurso." },
      { icone: "pessoa", titulo: "O que a pessoa faz", texto: "Confere cada recurso antes de ele seguir para o convênio." },
      { icone: "medico", titulo: "Quando entra o médico", texto: "Nos casos clínicos, que pedem avaliação médica." },
    ],
  },

  security: {
    id: "seguranca",
    title: ["Seus dados.", "Como a Seiva trata cada um deles."],
    items: [
      {
        title: "Acesso mínimo",
        text: "Pedimos e usamos apenas os dados necessários para recuperar as glosas, e só quem trabalha no seu caso tem acesso.",
      },
      {
        title: "Canal seguro",
        text: "Os dados trafegam por um canal protegido, combinado com a sua equipe antes de qualquer envio.",
      },
      {
        title: "Descarte ao fim do serviço",
        text: "Quando o serviço termina, os dados são devolvidos ou descartados, conforme o combinado em contrato.",
      },
    ],
    lgpd: "Tratamos os dados em linha com a Lei Geral de Proteção de Dados (LGPD).",
  },

  calculadora: {
    id: "calculadora",
    title: ["Quanto as glosas custam hoje?", "Faça a conta com três números."],
    aviso: "Estimativa com hipótese ilustrativa, não é resultado medido",
    // Mostrada junto do aviso. O número vem de hipoteseRecuperacao.
    hipoteseTexto: (p) => `A conta supõe que ${p}% do que hoje se perde poderia ser recuperado.`,
    // Hipótese comercial ILUSTRATIVA. Não é resultado medido.
    hipoteseRecuperacao: 0.7,
    // Preço da Seiva por mês em R$. Enquanto for null, a calculadora NÃO mostra ROI percentual.
    precoMensal: null,
    formulario: "Dados da sua clínica",
    campos: {
      faturamento: { label: "Faturamento mensal com convênios", placeholder: "R$ 200.000", max: 1000000000 },
      glosa: { label: "Taxa média de glosas", inicial: 10, min: 0, max: 30, passo: 0.5, ajuda: "Parte do faturamento que os planos recusam por mês." },
      recuperacao: { label: "Taxa atual de recuperação de glosas", inicial: 40, min: 0, max: 100, passo: 1, ajuda: "Quanto das glosas sua equipe já consegue reverter hoje." },
    },
    erro: (min, max) => `Use um valor entre ${min}% e ${max}%.`,
    vazio: "Informe o faturamento mensal com convênios para ver a estimativa.",
    destaque: { antes: "Estimativa de recuperação", depois: "por mês, além do que você já recupera" },
    indicadores: {
      glosado: "Glosas mensais",
      recuperado: "Recuperado hoje",
      perdido: "Segue sem recuperar hoje",
      anual: "Estimativa de recuperação em 12 meses",
    },
    roi: "Retorno estimado sobre o custo da Seiva",
  },

  perguntas: {
    id: "perguntas",
    title: ["Perguntas frequentes."],
    itens: [
      { p: "Glosas antigas entram?", r: "Só as que ainda estão no prazo de recurso do contrato." },
      { p: "O envio é automático?", r: "Não. Cada recurso é revisado por uma pessoa e segue pelo canal do convênio, com autorização da clínica." },
      { p: "Quanto custa?", r: "A clínica paga sobre o que o convênio pagar. O diagnóstico é gratuito." },
      { p: "O que preciso enviar?", r: "Demonstrativos e guias, depois do contrato de proteção de dados." },
      { p: "Minha equipe precisa operar algum software?", r: "Não. A Seiva é um serviço feito por uma equipe, não um software para a clínica operar." },
      { p: "Quem revisa os recursos?", r: "Uma pessoa revisa cada recurso antes do envio. Os casos clínicos vão para um médico." },
    ],
  },

  // SEÇÃO GUARDADA: para mostrar os depoimentos, preencha os itens abaixo e mude "visivel" para true.
  testimonials: {
    visivel: false,
    title: "Por que clientes confiam na Seiva",
    prev: "Depoimento anterior",
    next: "Próximo depoimento",
    counter: (i, n) => `${i} de ${n}`,
    // [TROCAR] Para cada depoimento: vídeo, miniatura e legenda de uma linha.
    items: [
      { video: "", thumb: "", caption: "[TROCAR] Nome, cargo e clínica", alt: "[TROCAR] Miniatura do depoimento 1" },
      { video: "", thumb: "", caption: "[TROCAR] Nome, cargo e clínica", alt: "[TROCAR] Miniatura do depoimento 2" },
      { video: "", thumb: "", caption: "[TROCAR] Nome, cargo e clínica", alt: "[TROCAR] Miniatura do depoimento 3" },
    ],
  },

  finalBanner: {
    id: "contato",
    title: ["Foque nos pacientes.", "A gente cuida do resto."],
  },

  footer: {
    navegacao: "Rodapé",
    rights: "Todos os direitos reservados.",
    // LINKS GUARDADOS: quando cada texto estiver publicado, coloque o link em "href" e mude "visivel" para true.
    terms: { visivel: false, label: "Termos de Uso", href: "#" },
    privacy: { visivel: false, label: "Política de Privacidade", href: "#" },
  },
};
