export interface BlogArticle {
  slug: string;
  title: string;
  description: string;
  category: string;
  publishedAt: string;
  readTime: string;
  intro: string;
  sections: { heading: string; paragraphs: string[] }[];
}

export const blogArticles: BlogArticle[] = [
  {
    slug: 'ar-condicionado-nao-gela-o-que-fazer',
    title: 'Ar-condicionado não gela: o que fazer antes de chamar um técnico',
    description: 'Veja as causas mais comuns para o ar-condicionado parar de gelar e quais verificações são seguras de fazer em casa.',
    category: 'Manutenção', publishedAt: '2026-10-08', readTime: '5 min de leitura',
    intro: 'Quando o aparelho liga, mas o ambiente continua quente, nem sempre o problema é falta de gás. Alguns sinais simples ajudam a entender o que está acontecendo e a evitar uma troca de peça desnecessária.',
    sections: [
      { heading: 'Comece pelo básico', paragraphs: ['Confira se o aparelho está no modo frio, se a temperatura foi ajustada corretamente e se as portas e janelas estão fechadas. Também observe se o disjuntor do ar-condicionado não desarmou.', 'Filtros muito sujos reduzem bastante a passagem de ar. Desligue o aparelho, retire os filtros conforme o manual e faça uma limpeza superficial. Não use o equipamento molhado.'] },
      { heading: 'Quando pode ser um problema técnico', paragraphs: ['Se o aparelho sopra pouco ar, congela a serpentina, faz ruídos diferentes ou volta a perder rendimento logo depois da limpeza, pode haver falha elétrica, obstrução, vazamento ou desgaste de componentes.', 'Nesses casos, o diagnóstico deve vir antes da recarga de gás ou da troca de qualquer peça. Um técnico consegue medir o sistema e apresentar o orçamento com clareza.'] },
    ],
  },
  {
    slug: 'de-quanto-em-quanto-tempo-fazer-manutencao',
    title: 'De quanto em quanto tempo fazer manutenção no ar-condicionado?',
    description: 'Entenda a frequência recomendada para limpeza e manutenção preventiva em casas, escritórios e empresas.',
    category: 'Manutenção preventiva', publishedAt: '2026-10-15', readTime: '4 min de leitura',
    intro: 'A frequência ideal depende do uso, do ambiente e da quantidade de poeira. Uma rotina preventiva ajuda a preservar o desempenho e a identificar problemas antes que eles parem o aparelho.',
    sections: [
      { heading: 'Uma referência para cada tipo de uso', paragraphs: ['Em residências com uso moderado, uma revisão a cada seis meses costuma ser uma boa referência. Em quartos usados diariamente, casas com pets ou ambientes com muita poeira, a limpeza pode precisar ser mais frequente.', 'Em lojas, consultórios e escritórios, o intervalo deve considerar o tempo de funcionamento e o fluxo de pessoas. Um plano periódico facilita o controle dos equipamentos.'] },
      { heading: 'O que é verificado na revisão', paragraphs: ['A manutenção preventiva pode incluir filtros, turbina, bandeja e dreno, conexões elétricas, capacitores, fixação, corrente do compressor e sinais de vazamento. O escopo deve ser explicado antes da execução.', 'Se o aparelho apresentar mau cheiro, gotejamento ou queda de rendimento, não espere o próximo intervalo: esses sinais merecem avaliação.'] },
    ],
  },
  {
    slug: 'como-escolher-ar-condicionado-para-quarto',
    title: 'Como escolher um ar-condicionado para o quarto',
    description: 'Saiba o que considerar além dos BTUs antes de instalar um ar-condicionado no quarto.',
    category: 'Instalação', publishedAt: '2026-10-22', readTime: '6 min de leitura',
    intro: 'Escolher o aparelho certo envolve mais do que olhar o preço. O tamanho do quarto, a incidência de sol e a infraestrutura disponível influenciam o conforto e o consumo de energia.',
    sections: [
      { heading: 'BTUs são só o começo', paragraphs: ['A capacidade precisa ser compatível com o tamanho do ambiente, o número de pessoas e a carga de calor. Um aparelho subdimensionado trabalha no limite; um muito grande pode ligar e desligar com frequência excessiva.', 'Uma avaliação no local ajuda a considerar paredes que recebem sol, eletrônicos e a circulação de ar antes da compra.'] },
      { heading: 'Pense na instalação antes do aparelho', paragraphs: ['Verifique o local da evaporadora, o caminho da tubulação, o ponto elétrico e onde a condensadora ficará. Uma instalação bem planejada reduz ruído, gotejamento e retrabalho.', 'Também vale comparar modelos com tecnologia inverter e buscar orientação profissional para a infraestrutura elétrica.'] },
    ],
  },
  {
    slug: 'mau-cheiro-no-ar-condicionado',
    title: 'Mau cheiro no ar-condicionado: causas e solução',
    description: 'Descubra por que o ar-condicionado pode ficar com mau cheiro e quando uma higienização profissional é necessária.',
    category: 'Higienização', publishedAt: '2026-10-29', readTime: '4 min de leitura',
    intro: 'O mau cheiro costuma indicar acúmulo de sujeira e umidade em partes internas do aparelho. Apenas limpar a parte externa ou aplicar perfume não resolve a origem do problema.',
    sections: [
      { heading: 'De onde vem o cheiro?', paragraphs: ['Filtros, turbina, bandeja e dreno podem acumular poeira, fungos e matéria orgânica. Quando o aparelho funciona, o fluxo de ar espalha o odor pelo ambiente.', 'Um dreno parcialmente obstruído também mantém água parada e pode causar cheiro, gotejamento e umidade.'] },
      { heading: 'Como resolver com segurança', paragraphs: ['A higienização deve respeitar o modelo do equipamento e proteger a parte elétrica. O profissional desmonta o que for necessário, limpa os componentes e verifica o escoamento da água.', 'Se o cheiro retornar rapidamente, é importante investigar a origem da umidade e a frequência de limpeza.'] },
    ],
  },
];

export function getArticle(slug: string) { return blogArticles.find((article) => article.slug === slug); }

