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
    desc5: "conteudo5",
    hab5: "conteudo5",
    crit5: "conteudo5",
    desc6: "conteudo6",
    hab6: "conteudo6",
    crit6: "conteudo6",
    desc7: "conteudo7",
    hab7: "conteudo7",
    crit7: "conteudo7",
    desc8: "conteudo8",
    hab8: "conteudo8",
    crit8: "conteudo8",
  };

  const conteudoId = mapaIds[tipo];
  const conteudo = document.getElementById(conteudoId);

  const textos = {
    desc: "<p>Realizamos uma redação dissertativa no modelo ENEM, com o tema “Desafios para a inclusão social por meio dos esportes no Brasil”, usando a plataforma Red1000. Primeiro fizemos o rascunho à mão e depois digitamos o texto.</p>",
    hab: "<p>Habilidades trabalhadas: H6 e H8</p>",
    crit: "<p>Percebi que ainda preciso melhorar bastante para alcançar uma nota mais satisfatória.</p>",

    desc1: "<p>O objetivo da atividade foi analisar Memórias Póstumas de Brás Cubas de forma criativa, por meio da produção de um anúncio publicitário do emplasto e de um verbete ilustrado sobre uma personagem feminina da obra.</p>",
    hab1: "<p>Habilidades trabalhadas: H4, H14 e H17</p>",
    crit1: "<p>A atividade foi criativa e me ajudou a entender melhor a obra. Tive um pouco de dificuldade com a linguagem, mas foi uma experiência diferente e interessante.</p>",

    desc2: "<p>Ler as obras obrigatórias do vestibular UFSC 2026 conforme o trimestre e, após cada leitura, acessar o mural do Padlet para avaliar o livro e deixar um comentário. Os prints dessa atividade devem ser incluídos no portfólio ao final de cada trimestre.</p>",
    hab2: "<p>Habilidades trabalhadas: H17</p>",
    crit2: "<p>A leitura me fez refletir sobre desigualdade e luta. Um texto critica a sociedade com ironia, o outro mostra de forma direta a dura realidade das mulheres nas fábricas.</p>",

    desc3: "<p>Desenvolver a leitura crítica e a interpretação do conto Pai contra mãe, de Machado de Assis, refletindo sobre o título e o contexto histórico do Realismo, além de estimular a criatividade por meio da reescrita do conto, criação de capa e pesquisa vocabular.</p>",
    hab3: "<p>Habilidades trabalhadas: H4 e H14 </p>",
    crit3: "<p>A atividade me fez refletir sobre as críticas sociais do conto e como Machado usa a ironia para mostrar uma realidade dura. Foi uma leitura forte e importante.</p>",

    desc4: "<p>Produzir uma biografia pessoal em terceira pessoa, refletindo sobre sua identidade, origem, trajetória escolar, interesses acadêmicos e aspirações profissionais, desenvolvendo a habilidade de autoconhecimento e expressão escrita para contextos formais e profissionais.</p>",
    hab4: "<p>Habilidades trabalhadas: H22</p>",
    crit4: "<p>Achei a atividade simples, mas útil. Foi legal pensar em como me apresentar e contar um pouco sobre mim.</p>", 

    desc5: "<p>Produzir um site em grupo com conteúdos confiáveis sobre temas variados, como direitos humanos, cinema, literatura e história, desenvolvendo habilidades de pesquisa, organização de informações e uso criativo da tecnologia.</p>",
    hab5: "<p>Habilidades trabalhadas: H23 </p>",
    crit5: "<p>Gostei da atividade porque pude aprender com diferentes fontes e entender melhor assuntos importantes. Foi legal montar o site e ver como o repertório faz diferença na hora de informar.</p>",

    desc6: "<p>Dando continuidade à nossa revista literária Literatura Viva, acrescentamos novas atividades. A primeira consistiu na produção de duas cartas, um manifesto, um poema e uma arte de minha autoria, todos inspirados nos acontecimentos e personagens do livro Parque Industrial. Já a segunda proposta foi a elaboração de um vídeo.</p>",
    hab6: "<p>Habilidades trabalhadas: H4 e H24 </p>",
    crit6: "<p>A atividade foi interessante porque permitiu explorar a obra de forma criativa, unindo escrita, arte e interpretação.</p>",

      desc7: "<p>Nas aulas de inglês, estudamos um novo conteúdo: Simple Present e Present Continuous. Para praticar, recebemos como proposta a criação de um texto em formato de biografia, no qual deveríamos falar sobre alguns de nossos interesses pessoais ligados à cultura artística, como filme, artista e música preferidos.</p>",
      hab7: "<p>Habilidades trabalhadas: H11 e H25 </p>",
      crit7: "<p>A atividade foi útil porque ajudou a treinar o uso do Simple Present e do Present Continuous de forma prática, além de permitir expressar meus gostos pessoais em inglês.</p>",

       desc8: "<p>Realização de uma redação na plataforma Redação Online</p>",
      hab8: "<p>Habilidades não informadas</p>",
      crit8: "<p>Foi importante porque me ajudou a praticar a escrita de forma estruturada, permitindo refletir sobre o tema e melhorar minha organização de ideias.</p>",



  };

  conteudo.innerHTML = textos[tipo];

  const nav = elemento.parentElement;
  const itens = nav.querySelectorAll("li");
  itens.forEach(li => li.classList.remove("ativo"));
  elemento.classList.add("ativo");
}
