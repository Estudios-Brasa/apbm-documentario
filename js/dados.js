/* =========================================================
   Conteúdo do site — edite aqui (fonte: Tratamento Editorial v6
   e Anexo I do Edital 006/P/2024). Textos marcados como
   "proposta" ainda precisam de validação da direção.
   ========================================================= */

window.APBM = {
  atos: {
    1: { nome: "O que existe", resumo: "O lugar e suas camadas: a arquitetura de Rino Levi, os jardins de Burle Marx, a fábrica como cidade dentro da cidade." },
    2: { nome: "O que se tornou", resumo: "De complexo industrial a parque público: o tombamento, a luta pela preservação e o vínculo que a cidade ainda constrói." },
    3: { nome: "O que pode ser", resumo: "O parque como farol: o que é preciso para que ele se torne referência nacional — e o que outros lugares já provaram ser possível." }
  },

  /* Os 10 personagens do documentário. Cada um conduz um videocast. */
  personagens: [
    { id: "malu", nome: "Maria Lúcia Gomes (Malu)", iniciais: "MG", protagonista: true,
      papel: "A guardiã da memória",
      bio: "Cresceu dentro do complexo nos anos 1960–70, conviveu com Burle Marx e transformou a herança da família em décadas de defesa do lugar." },
    { id: "ademir", nome: "Ademir Pereira dos Santos", iniciais: "AS", protagonista: true,
      papel: "O pesquisador-visionário",
      bio: "Arquiteto e historiador, autor de “Arquitetura Industrial – São José dos Campos”. Conduz visitas guiadas pelo parque toda semana." },
    { id: "penedo", nome: "Alexandre Penedo", iniciais: "AP",
      papel: "O arco histórico completo",
      bio: "Pesquisou, publicou e articulou o tombamento do complexo pelo IPHAN. Doutor em Arquitetura pela FAU-USP." },
    { id: "gutlich", nome: "George Rembrandt Gütlich", iniciais: "GG",
      papel: "A materialidade e a poética construtiva",
      bio: "Lê o tijolo, a forma e os murais de Burle Marx — a porta de entrada da arquitetura para quem não é arquiteto." },
    { id: "nadia", nome: "Nádia Kojio", iniciais: "NK",
      papel: "A memória documental",
      bio: "Revela o que os arquivos públicos guardam sobre a Tecelagem e o que os registros contam que os livros não publicaram." },
    { id: "veiga", nome: "Ricardo Veiga", iniciais: "RV",
      papel: "A ação e a preservação concreta",
      bio: "Arquiteto, ex-presidente da APBM, autor do Plano de Manejo do parque e articulador das leis de proteção do complexo." },
    { id: "chuster", nome: "Vítor Chuster", iniciais: "VC",
      papel: "O contexto urbano e histórico",
      bio: "Situa a Tecelagem na história de São José dos Campos — da cidade sanatorial à cidade industrial." },
    { id: "akinaga", nome: "Patrícia Harumi Akinaga", iniciais: "PA",
      papel: "O paisagismo como infraestrutura viva",
      bio: "Fez o diagnóstico técnico in loco do jardim de Burle Marx e tem repertório em restauro de jardins históricos tombados." },
    { id: "maciel", nome: "Lidiane Maria Maciel", iniciais: "LM",
      papel: "A sociologia do território",
      bio: "Pesquisa a produção social do espaço e o direito à cidade: o que faz um patrimônio ser apropriado pela comunidade." },
    { id: "oswaldo", nome: "Oswaldo Almeida Jr.", iniciais: "OA",
      papel: "A mediação cultural e comunitária",
      bio: "Anos de programação cultural no parque. Responde o que ainda falta para a cidade reconhecer o que tem." }
  ],

  /* 10 videocasts — PROPOSTA: um episódio por personagem, aprofundando
     o eixo exclusivo de cada um. Duração prevista ~60 min. */
  episodios: [
    { n: 1, pessoa: "malu", atos: [1, 2, 3], picto: 4, cor: "c2",
      titulo: "A casa era uma fábrica",
      resumo: "A menina que cresceu dentro do complexo, o cheiro e o som que o corpo guarda — e o que ela sonha para as próximas gerações.",
      pergunta: "O que você quer que as próximas gerações encontrem aqui — não o que existe hoje, mas o que você sonha?" },
    { n: 2, pessoa: "ademir", atos: [2, 3], picto: 5, cor: "c1",
      titulo: "Uma visita guiada pelo que ainda não existe",
      resumo: "O pesquisador que virou monitor percorre o parque e mostra onde ele levaria um ministro para convencê-lo de que isto aqui é extraordinário.",
      pergunta: "O que esse parque precisa para se tornar referência nacional — o que ainda falta?" },
    { n: 3, pessoa: "penedo", atos: [1, 2, 3], picto: 2, cor: "c3",
      titulo: "23 anos até o tombamento",
      resumo: "Como um estudante identificou algo que o Brasil levaria décadas para reconhecer — e o que falta agora que o IPHAN reconheceu.",
      pergunta: "Quando você publicou em 1998, o tombamento federal era imaginável?" },
    { n: 4, pessoa: "gutlich", atos: [1, 3], picto: 3, cor: "c4",
      titulo: "O que o tijolo diz",
      resumo: "Galpão para Máquinas, Usina de Leite, DPA: a poética construtiva de Rino Levi e os murais de Burle Marx lidos de perto.",
      pergunta: "O que você vê nesse tijolo que a maioria passa sem notar?" },
    { n: 5, pessoa: "nadia", atos: [1], picto: 8, cor: "c2",
      titulo: "O que os arquivos guardam",
      resumo: "Fotos, plantas e documentos do Arquivo Público Municipal: a memória institucional de um lugar e o que ainda não foi contado.",
      pergunta: "Existe algum documento valioso que poucas pessoas conhecem?" },
    { n: 6, pessoa: "veiga", atos: [2, 3], picto: 1, cor: "c1",
      titulo: "Como se salva um patrimônio",
      resumo: "Leis, Plano de Manejo e batalhas institucionais — e a utopia de um arquiteto para o parque daqui a 20 anos.",
      pergunta: "Como seria esse parque daqui a 20 anos? O que existiria aqui que hoje não existe?" },
    { n: 7, pessoa: "chuster", atos: [1], picto: 2, cor: "c3",
      titulo: "A cidade antes da fábrica",
      resumo: "Que São José dos Campos era essa quando a Tecelagem chegou — do período sanatorial ao bairro Santana — e como o complexo moldou a cidade.",
      pergunta: "Que cidade era essa quando a Tecelagem chegou — e como ela moldou SJC?" },
    { n: 8, pessoa: "akinaga", atos: [1, 3], picto: 7, cor: "c4",
      titulo: "Um jardim de Burle Marx precisa de quê?",
      resumo: "O diagnóstico técnico do jardim da Residência Olivo Gomes: o que está preservado, o que corre risco e como se restaura um jardim tombado.",
      pergunta: "O que esse jardim precisa para continuar vivo?" },
    { n: 9, pessoa: "maciel", atos: [2, 3], picto: 6, cor: "c2",
      titulo: "Patrimônio vivo, não monumento",
      resumo: "Direito à cidade e apropriação do espaço público: o que transforma um território tombado em um lugar da comunidade.",
      pergunta: "O que é preciso para que um território extraordinário seja plenamente apropriado pela comunidade?" },
    { n: 10, pessoa: "oswaldo", atos: [2, 3], picto: 1, cor: "c1",
      titulo: "O vínculo que falta construir",
      resumo: "Depois de anos de programação cultural no parque, o que ainda falta para que São José dos Campos reconheça o que tem?",
      pergunta: "Depois de anos trabalhando para que a cidade se importe com esse lugar — o que ainda falta?" }
  ],

  /* Acervo arquitetônico (Tratamento Editorial v6, seção 7) */
  acervo: [
    { ano: "1951", obra: "Mercado para Operários", autor: "Rino Levi", texto: "Madeira e tesouras invertidas. Um dos primeiros supermercados do Brasil. Destruído por incêndio em 1953." },
    { ano: "1951", obra: "Residência Olivo Gomes", autor: "Rino Levi e equipe", texto: "Tijolo aparente e madeira integrados ao meio. Participou da I Bienal de Arquitetura de São Paulo. Hoje em restauro." },
    { ano: "1953–54", obra: "Conjunto Residencial para Operários", autor: "Rino Levi", texto: "Previa 518 casas, creche, escola, igreja e estádio. Só as Casas de Colonos saíram do papel." },
    { ano: "1957", obra: "Galpão para Máquinas", autor: "Rino Levi", texto: "Telhado semicircular em eixo com o galpão. A obra-símbolo do complexo e monumento da arquitetura industrial brasileira." },
    { ano: "1963–65", obra: "Usina de Leite", autor: "Rino Levi", texto: "Tijolo aparente e murais cerâmicos de Burle Marx emoldurando a guarita de acesso." },
    { ano: "1966", obra: "Jardins da Residência Olivo Gomes", autor: "Roberto Burle Marx", texto: "Um dos mais expressivos jardins particulares de Burle Marx, com quatro painéis em cerâmica." },
    { ano: "1971", obra: "Depósito de Produtos Acabados", autor: "Rino Levi", texto: "Empenas cegas de tijolo, gárgulas e quebra-sóis. Erguido para o sucesso dos Cobertores Parahyba." },
    { ano: "2021", obra: "Tombamento pelo IPHAN", autor: "Patrimônio Nacional", texto: "Reconhecimento federal de um pedido que existia desde 1994.", destaque: true }
  ],

  /* Referências internacionais (seção 10) — Ato 3 */
  referencias: [
    { nome: "Landschaftspark Duisburg-Nord", lugar: "Alemanha · 1991", licao: "A identidade industrial é o ativo, não o obstáculo." },
    { nome: "Tate Modern", lugar: "Londres · 2000", licao: "O contêiner industrial pode superar qualquer nova construção." },
    { nome: "High Line", lugar: "Nova York · 2009", licao: "Patrimônio industrial como motor de desenvolvimento urbano." },
    { nome: "Zeche Zollverein", lugar: "Essen · UNESCO 2001", licao: "Tombamento máximo não impede usos contemporâneos — potencializa." },
    { nome: "Matadero Madrid", lugar: "Espanha · 2007", licao: "Diversidade de usos dentro de uma linguagem arquitetônica coerente." },
    { nome: "Parque das Nações", lugar: "Lisboa · 1998", licao: "Grandes eventos catalisam a requalificação — se houver plano de legado." }
  ]
};
