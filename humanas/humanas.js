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
    hab3: "<p>C5: Aplicar os fundamentos da cidadania, favorecendo uma atuação consciente do indivíduo na sociedade. C6: Avaliar a sociedade como um sistema complexo, estruturado sob os aspectos políticos, econômicos, sociais e geoambientais. H30: Analisar as lutas sociais e conquistas obtidas no que se refere às mudanças nas legislações ou nas políticas públicas. H40: Analisar o processo de formação das instituições sociais e políticas, compreendendo seu papel na sociedade.</p>",
    crit3: "<p>A atividade foi importante porque ajudou a relacionar a teoria sobre totalitarismo</p>",
  
    desc4: "<p>O objetivo desta atividade foi analisar a localização, participação na 2ª Guerra Mundial, composição étnica e religiosa, além do processo de independência de um país, relacionando esses aspectos ao contexto histórico estudado em sala de aula..</p>",
    hab4: "<p>H30 – Analisar as lutas sociais e conquistas obtidas no que se refere às mudanças nas legislações ou nas políticas  públicas. H39 – Relacionar o papel das instituições sociais às soluções para problemas políticos, econômicos, sociais e  ambientais no contexto da sociedade brasileira. H40 – Analisar o processo de formação das instituições sociais e políticas, compreendendo seu papel na sociedade.</p>",
    crit4: "<p>Achei interessante pesquisar sobre o Mali, porque percebi como o processo de independência foi marcado por desafios políticos e sociais. A atividade me ajudou a entender melhor a ligação entre a colonização, as disputas internas e as dificuldades que o país ainda enfrenta atualmente.</p>",
  
  
  
  
  
  };

  conteudo.innerHTML = textos[tipo];

  const nav = elemento.parentElement;
  const itens = nav.querySelectorAll("li");
  itens.forEach(li => li.classList.remove("ativo"));
  elemento.classList.add("ativo");
}
