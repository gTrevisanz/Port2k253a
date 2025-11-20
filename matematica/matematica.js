function mostrarConteudo(tipo, elemento) {
  const mapaIds = {
    desc: "conteudo",
    hab: "conteudo",
    crit: "conteudo",
    desc1: "conteudo1",
    hab1: "conteudo1",
    crit1: "conteudo1",
    desc2: "conteudo2",
    hab2: "conteudo2",
    crit2: "conteudo2",
    desc3: "conteudo3",
    hab3: "conteudo3",
    crit3: "conteudo3",
    desc4: "conteudo4",
    hab4: "conteudo4",
    crit4: "conteudo4",
  };

  const conteudoId = mapaIds[tipo];
  const conteudo = document.getElementById(conteudoId);

  const textos = {
    desc: "<p>O objetivo dessa atividade é compreender como a probabilidade pode ser aplicada em situações do dia a dia, a partir da análise do filme Quebrando a Banca.</p>",
    hab: "<p>Habilidades trabalhadas: C5 H31 e H32.</p>",
    crit: "<p>Já assisti a alguns filmes na escola, mas esse foi, de longe, o melhor. A história prende a atenção do início ao fim, com um enredo envolvente e um final muito bom.</p>",

    desc1: "<p>Criar um jogo que use conceitos de análise combinatória e probabilidade, aplicando a matemática de forma prática e criativa, com foco no raciocínio lógico, tomada de decisão e trabalho em grupo.</p>",
    hab1: "<p>Habilidades trabalhadas: H30 e H31</p>",
    crit1: "<p>Achei a atividade divertida e desafiadora, porque me fez usar a matemática de um jeito diferente e criativo. Foi legal trabalhar em grupo e pensar em estratégias para montar um jogo com lógica e probabilidade.</p>",
    
    desc2: "<p>Elaboramos um formulário no Google Forms para coletar informações dos alunos da escola, após isso, a criação de uma apresentação em slides. O objetivo  era apresentar uma análise crítica das estatísticas obtidas. Nosso tema abordou a prova do PASSE e as dificuldades enfrentadas pelos alunos, utilizando conceitos de média, mediana e moda para organizar e interpretar os dados coletados.</p>",
    hab2: "<p>Habilidades trabalhadas: C4 e H27</p>",
    crit2: "<p>Ao realizar a atividade, percebi que coletar e organizar os dados foi fundamental para entender melhor as dificuldades dos alunos na prova do PASSE.</p>",
    
    desc3: "<p>Realização da prova Passe de Matemática, uma avaliação padronizada para aferir os conhecimentos adquiridos ao longo do período letivo.</p>",
    hab3: "<p>Habilidades nao informadas</p>",
    crit3: "<p>Preciso melhorar meu desepenho.</p>",

    desc4: "<p>Realização da prova Passe de Matemática, uma avaliação padronizada para aferir os conhecimentos adquiridos ao longo do período letivo.</p>",
    hab4: "<p>Habilidades nao informadas</p>",
    crit4: "<p>Preciso melhorar meu desepenho.</p>",
  };

  conteudo.innerHTML = textos[tipo];

  const nav = elemento.parentElement;
  const itens = nav.querySelectorAll("li");
  itens.forEach(li => li.classList.remove("ativo"));
  elemento.classList.add("ativo");
}
