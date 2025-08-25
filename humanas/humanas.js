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
    desc: "<p>Introduzir o estudo da geopolítica de forma leve e interativa, incentivando a comparação entre diferentes países por meio de jogos e apresentações em dupla, promovendo a compreensão das realidades geográficas, políticas e sociais das nações no cenário mundial.</p>",
    hab: "<p>Habilidades trabalhadas: C2 H8 H10 H12.</p>",
    crit: "<p>Escolhi a Turquia e achei interessante conhecer sua geografia, cultura e importância política. A atividade ajudou a entender melhor sua posição no cenário mundial.</p>",

    desc1: "<p>Aprofundar o estudo da geopolítica por meio da conclusão do seminário, leitura de conceitos, pesquisa sobre organismos internacionais e discussão em grupo, desenvolvendo análise crítica e compreensão das relações internacionais.</p>",
    hab1: "<p>Habilidades trabalhadas: C2 H8 H10 H12</p>",
    crit1: "<p>Falei sobre a UNCTAD e achei interessante conhecer sua função no comércio global. A atividade ajudou a entender melhor como decisões internacionais afetam o nosso dia a dia.</p>",
  
    desc2: "<p>A gente fez sobre o Rodrigues Alves, onde falamos sobre o mesmo, descrevendo uma biografia, seus atos, leis implementadas, opinião do público sobre ele e assim por diante.</p>",
    hab2: "<p>C2: Compreender a importância do trabalho na constituição das sociedades e na formação dos sujeitos. C4: Interpretar dados e informações referentes aos aspectos políticos, econômicos, sociais e culturais da sociedade contemporânea. H10: Compreender as transformações no mundo do trabalho, geradas por mudanças na ordem econômica. H22: Analisar, na perspectiva humana e social, as principais características e dinâmicas dos fluxos da sociedade.</p>",
    crit2: "<p>Ao pesquisar sobre Rodrigues Alves, percebi que conhecer sua biografia e suas ações ajudou a compreender melhor seu impacto histórico.</p>",
    
    desc3: "<p>O objetivo da atividade foi aplicar os conhecimentos adquiridos em sala de aula sobre totalitarismo e governos totalitários, de modo a apresentar uma justificativa clara de por que o personagem escolhido se encaixa ou participou de um regime desse tipo.</p>",
    hab3: "<p>Habilidades trabalhadas: C2 H8 H10 H12</p>",
    crit3: "<p>Falei sobre a UNCTAD e achei interessante conhecer sua função no comércio global. A atividade ajudou a entender melhor como decisões internacionais afetam o nosso dia a dia.</p>",
  
    desc4: "<p>Aprofundar o estudo da geopolítica por meio da conclusão do seminário, leitura de conceitos, pesquisa sobre organismos internacionais e discussão em grupo, desenvolvendo análise crítica e compreensão das relações internacionais.</p>",
    hab4: "<p>Habilidades trabalhadas: C2 H8 H10 H12</p>",
    crit4: "<p>Falei sobre a UNCTAD e achei interessante conhecer sua função no comércio global. A atividade ajudou a entender melhor como decisões internacionais afetam o nosso dia a dia.</p>",
  
  
  
  
  
  };

  conteudo.innerHTML = textos[tipo];

  const nav = elemento.parentElement;
  const itens = nav.querySelectorAll("li");
  itens.forEach(li => li.classList.remove("ativo"));
  elemento.classList.add("ativo");
}
