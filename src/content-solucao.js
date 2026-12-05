// =====================================================================
// TEXTOS DA PÁGINA "SOLUÇÃO" (/solucao/)
// =====================================================================
// PENDÊNCIAS ANTES DE PUBLICAR (não aparecem na página):
// [CONFIRMAR COM JOCA] percentual da comissão. Enquanto "percentual" estiver vazio, a página não mostra
//   número nem o exemplo em reais. Antes de publicar, validar com advogado (Resolução CFM 2.448/2025
//   levanta dúvida sobre remuneração atrelada a glosa).
// [CONFIRMAR COM JOCA] nome do médico parceiro e se a camada clínica entra no piloto ou só depois.
// [CONFIRMAR COM JOCA] definição exata do "35%+".
// [CONFIRMAR COM JOCA] regra exata de atribuição no contrato (pergunta "E se a clínica já recorre...").
// [CONFIRMAR COM JOCA] prazo médio até o dinheiro entrar: só citar depois de medir no piloto.
// [CONFIRMAR COM JOCA] regra de saída: a pergunta "E se eu quiser sair?" fica oculta até ter resposta.
//
// MÉTRICAS (35%+, 90%+, 10x): nenhuma foi medida ainda. Por isso a legenda usada é a de METAS.
//   Só trocar para "legendaResultados" depois do teste com gabarito, com os números medidos.
// =====================================================================

export const solucao = {
  rotulo: "A solução",
  titulo: "Como a Seiva recupera as glosas da sua clínica",
  resumo: [
    "A Seiva é um serviço. Você não compra software nem paga mensalidade: nós fazemos o trabalho de recurso de glosa por você.",
    "A IA lê seus demonstrativos e guias, encontra o que foi glosado, separa o que vale recorrer do que não vale e prepara o recurso. Uma pessoa da equipe revisa tudo antes do envio.",
    "Você só paga sobre o que o plano efetivamente pagar, confirmado no demonstrativo.",
  ],

  problema: {
    id: "problema",
    menu: "O problema",
    titulo: "O problema que resolvemos",
    paragrafos: [
      "Toda clínica que atende convênio conhece a cena: o lote vai, o demonstrativo volta, e parte do valor não foi paga. Às vezes o erro é da clínica (uma senha que não foi digitada, uma carteirinha desatualizada). Às vezes é do plano (um reajuste que não foi aplicado, uma regra do contrato ignorada).",
      "Para recuperar, alguém precisa conferir item por item, achar a prova, escrever o recurso e cumprir o prazo. Em clínica pequena e média, essa pessoa quase sempre é a mesma que fatura, atende e cobra. O recurso fica para depois, e o prazo passa.",
    ],
    dado: {
      numero: "15% a 17%",
      texto: "do faturamento é a glosa inicial nos hospitais associados à Anahp.",
      fonte: "Anahp, dados de 2024",
      nota: "Em clínicas menores ainda não há dado público equivalente.",
    },
  },

  passos: {
    id: "passo-a-passo",
    menu: "Passo a passo",
    titulo: "Como funciona, passo a passo",
    itens: [
      {
        titulo: "Diagnóstico gratuito",
        texto: "Você nos envia os demonstrativos e as guias de um período combinado. Nós lemos tudo, sem tocar no seu sistema, e devolvemos:",
        lista: [
          "quanto foi glosado e por qual motivo;",
          "o que tem chance de recurso e o que é glosa devida (onde recorrer só gasta tempo);",
          "o que se repete todo mês e pode ser corrigido na origem;",
          "os prazos de recurso que estão correndo.",
        ],
        nota: "No diagnóstico olhamos apenas erros administrativos. Não emitimos parecer clínico.",
        destaque: { antes: "Ao final, fechamos com você a ", forte: "lista de glosas em aberto", depois: ", assinada pelas duas partes. Essa lista é o ponto de partida: é por ela que se mede depois o que a Seiva recuperou." },
      },
      {
        titulo: "Preparação dos recursos administrativos",
        texto: "Com a lista fechada, a Seiva prepara os recursos das glosas administrativas: cadastro, senha, código, autorização, prazo, valor de tabela, regra do contrato. Para cada glosa:",
        subpassos: [
          { quem: "IA", titulo: "A IA lê e classifica", texto: "Identifica o motivo, confere a guia, a autorização e o contrato, e diz se vale recorrer." },
          { quem: "IA", titulo: "A IA monta o recurso", texto: "Separa a evidência (print do portal, cláusula do contrato, autorização, cadastro) e redige o texto." },
          { quem: "Equipe", titulo: "Uma pessoa revisa", texto: "Todo recurso passa por alguém da equipe antes de sair. Casos simples têm revisão rápida. Casos com dúvida têm revisão sênior." },
          { quem: "Equipe", titulo: "O recurso é enviado", texto: "Dentro do prazo do contrato, e acompanhamos a resposta do plano." },
        ],
        nota: "Quando a mesma glosa se repete (por exemplo, o plano aplicando a mesma regra errada todo mês), além de recorrer item a item, mostramos o padrão para que seja corrigido na fonte.",
      },
      {
        titulo: "Casos clínicos, só com médico",
        texto: "Algumas glosas questionam a necessidade ou a adequação do procedimento. Essas não são administrativas.",
        // [CONFIRMAR COM JOCA] nome do médico parceiro e se essa camada entra no piloto ou só depois
        destaque: { antes: "Nesses casos, a análise e a assinatura são de ", forte: "médico com CRM", depois: ". A IA pode organizar documentos, mas não faz avaliação clínica nem decide o caso." },
      },
      {
        titulo: "Pagamento e relatório",
        texto: "Quando o plano paga, conferimos o valor no demonstrativo de pagamento. Só então a comissão é calculada. Ao fim de cada ciclo, você recebe um relatório com o que foi recorrido, o que foi pago, o que foi negado e o que mudar no faturamento para a glosa não voltar.",
      },
    ],
  },

  documentos: {
    id: "documentos",
    menu: "Como os documentos chegam",
    titulo: "Como os documentos chegam até nós",
    intro: "Começamos simples e só avançamos quando você quiser.",
    fases: [
      { fase: "Piloto", como: "Você exporta demonstrativos e guias para uma pasta segura.", voce: "Exportar os arquivos do período combinado." },
      { fase: "Depois", como: "Acessamos o portal do plano com sua autorização formal.", voce: "Assinar a autorização de acesso." },
      { fase: "Mais adiante", como: "Integração com o sistema da clínica.", voce: "Liberar a integração com seu fornecedor de sistema." },
    ],
    prontuario: "Prontuário só é pedido quando um caso específico exigir, e só aquele caso.",
    linkInfra: { antes: "Para saber como tratamos esses dados e onde roda a IA, veja a página ", label: "Infraestrutura e IA", href: "/como-funciona/", depois: "." },
  },

  custo: {
    id: "quanto-custa",
    menu: "Quanto custa",
    titulo: "Quanto custa",
    // [CONFIRMAR COM JOCA] percentual. Exemplo: "20" (sem o símbolo %). Vazio = a página não mostra número.
    percentual: "",
    itens: [
      { titulo: "Diagnóstico", texto: "Gratuito." },
      { titulo: "Taxa fixa ou mensalidade", texto: "Nenhuma." },
      { titulo: "Comissão", texto: "{percentual} sobre o valor que o plano efetivamente pagar, confirmado no demonstrativo de pagamento." },
      { titulo: "Base de cálculo", texto: "Só glosas da lista assinada no diagnóstico e glosas novas do período do piloto." },
    ],
    exemplo: "Se o plano pagar R$ 10.000 a partir dos recursos preparados pela Seiva, a comissão é de {valor}.",
    semPagamento: "Se o plano não pagar, você não paga nada.",
  },

  piloto: {
    id: "piloto",
    menu: "O piloto de 90 dias",
    titulo: "O piloto de 90 dias",
    periodos: [
      { de: 1, ate: 14, texto: "Diagnóstico, lista de glosas em aberto assinada, configuração da pasta segura." },
      { de: 15, ate: 80, texto: "Preparação, revisão e envio dos recursos, acompanhamento das respostas." },
      { de: 81, ate: 90, texto: "Fechamento, conferência dos pagamentos e relatório final." },
    ],
    nota: "O piloto cobre glosas passadas (dentro do prazo de recurso) e glosas novas que chegarem no período.",
  },

  testes: {
    id: "testes",
    menu: "Nossos testes",
    titulo: "Nossos testes",
    paragrafos: [
      "Antes de atender a primeira clínica, estamos testando a Seiva em testes privados: clínicas e planos fictícios, com guias, demonstrativos e contratos montados com erros conhecidos, para conferir se a IA acerta.",
      "Os cenários incluem armadilhas que acontecem na vida real: o mesmo código de glosa sendo recuperável em um caso e devido em outro, um débito indevido que só aparece no demonstrativo de pagamento, e glosas que não devem ser recorridas.",
    ],
    metricas: [
      // [CONFIRMAR COM JOCA] definição do 35%+
      { numero: "35%+", texto: "do valor glosado identificado como recuperável e preparado para recurso" },
      { numero: "90%+", texto: "de precisão na análise de glosas" },
      { numero: "10x", texto: "mais agilidade na operação" },
    ],
    // LEGENDA A: verdadeira enquanto os números não forem medidos
    legenda: "Metas que estamos validando em testes privados internos da Seiva, com dados simulados, dezembro de 2026. Ainda sem resultado em clínica cliente.",
    // LEGENDA B: usar só depois do teste com gabarito, trocando os números pelos medidos
    // legenda: "Resultados de testes privados internos da Seiva, com dados simulados, dezembro de 2026. Ainda sem resultado em clínica cliente. Recuperação: percentual do valor glosado que a Seiva indicou como recuperável e preparou para recurso. Precisão: acerto na decisão de recorrer ou não, comparado com o gabarito. Agilidade: tempo por glosa com a Seiva comparado com o trabalho manual na mesma amostra.",
  },

  perguntas: {
    id: "perguntas",
    menu: "Perguntas frequentes",
    titulo: "Perguntas frequentes",
    itens: [
      { p: "Preciso trocar de sistema ou dar acesso ao meu sistema?", r: "Não. No piloto, basta exportar os arquivos para uma pasta segura." },
      // [CONFIRMAR COM JOCA] regra exata de atribuição no contrato
      { p: "E se a clínica já recorre algumas glosas sozinha?", r: "Por isso existe a lista assinada no diagnóstico. A comissão incide só sobre o que está nessa lista ou chega no período, e só quando o plano paga por recurso preparado pela Seiva." },
      { p: "A IA decide sozinha?", r: "Não. Uma pessoa revisa todo recurso antes do envio. Casos clínicos dependem de médico com CRM." },
      { p: "Vocês recorrem tudo?", r: "Não. Parte da glosa é devida, e recorrer nesses casos desgasta a relação com o plano. Dizemos com clareza o que não vale recorrer." },
      // [CONFIRMAR COM JOCA] só citar prazo médio depois de medir no piloto
      { p: "Quanto tempo até o dinheiro entrar?", r: "Depende do prazo de resposta e de pagamento de cada plano, definido em contrato." },
      // [CONFIRMAR COM JOCA] regra de saída e o que acontece com recursos já enviados. Preencha "r" e mude visivel para true.
      { p: "E se eu quiser sair?", r: "", visivel: false },
    ],
  },
};
