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
    crit5: "<p>Gostei da atividade porque pude aprender com diferentes fontes e entender melhor assuntos importantes. Foi legal montar o site e ver como o repertório faz diferença na hora de informar.</p>"

  };

  conteudo.innerHTML = textos[tipo];

  const nav = elemento.parentElement;
  const itens = nav.querySelectorAll("li");
  itens.forEach(li => li.classList.remove("ativo"));
  elemento.classList.add("ativo");
}
