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
    crit6: "conteudo6"

  };
  const conteudoId = mapaIds[tipo];
  const conteudo = document.getElementById(conteudoId);

  const textos = {
    desc: "<p>O objetivo foi analisar a aplicação da estequiometria na indústria brasileira, explorando reagentes, produtos, rendimento das reações e seus impactos econômicos e ambientais.</p>",
    hab: "<p>Habilidades trabalhadas: C2 H7, H9 e H10.</p>",
    crit: "<p>Na apresentação, eu e meu grupo falamos sobre a produção de amônia na agroindústria, usando o Processo de Haber-Bosch. Apesar de alguns erros nos slides, conseguimos corrigir depois. Foi uma boa experiência.</p>",

    desc1: "<p>O objetivo da aula é compreender os impactos de diferentes tipos de poluição na vida das pessoas e no meio ambiente, analisando casos reais e propondo soluções por meio de políticas públicas.</p>",
    hab1: "<p>Habilidades trabalhadas: C1 H1, H2 e H4.</p>",
    crit1: "<p>Achei a atividade interessante porque me fez refletir sobre como a poluição afeta o meio ambiente. Eu fiquei responsável por responder sobre os impactos ambientais a curto, médio e longo prazo.</p>",

    desc2: "<p>O objetivo da atividade foi pesquisar o conceito de decaimento radioativo, entender suas aplicações no cotidiano e apresentar os resultados, destacando a relevância desse fenômeno em diferentes contextos.</p>",
    hab2: "<p>Habilidades trabalhadas: C1, H1 H3 e H4.</p>",
    crit2: "<p>Gostei de estudar sobre o decaimento radioativo e tempo de meia vida.</p>",

    desc3: "<p>Organizar e revisar de forma visual os principais conceitos de eletrostática e corrente elétrica, facilitando a memorização e a compreensão dos temas como carga elétrica, eletrização, força e campo elétrico, potencial elétrico e corrente, auxiliando nos estudos e na preparação para avaliações.</p>",
    hab3: "<p>Habilidades trabalhadas:  H29, H30 e H31.</p>",
    crit3: "<p>Achei o mapa mental uma forma prática de revisar o conteúdo. Ele me ajudou a visualizar melhor as relações entre os temas e a fixar as informações de um jeito mais leve.</p>",

    desc4: "<p>O objetivo central deste trabalho foi a criação de um glossário técnico ilustrado e matemático, reunindo de forma organizada os principais conceitos relacionados à eletroquímica e à eletricidade. A proposta buscou não apenas apresentar definições claras e objetivas, mas também destacar as aplicações desses conceitos no cotidiano, facilitando a compreensão da importância prática desses fenômenos na vida diária.</p>",
    hab4: "<p>C2 - Aplicar os conceitos fundamentais e estruturas procedimentais das Ciências da Natureza na explicação de fenômenos cotidianos, bem como dominar processos e práticas da investigação científica. H6 - Compreender os conceitos relacionados à Física em seus diferentes ramos: Astronomia, Mecânica, Acústica, Óptica, Termologia, Calorimetria, Ondulatória Eletricidade, Magnetismo e Física Moderna e Nuclear.</p>",
    crit4: "<p>Acredito que o glossário ficou bem organizado e útil para estudo, pois reúne conceitos, fórmulas e ilustrações de forma clara..</p>",

    desc5: "<p>A atividade, realizada de forma individual, teve como objetivo avaliar nossos conhecimentos, tanto os adquiridos em sala de aula quanto os obtidos por meio de estudos independentes e pesquisas na internet.</p>",
    hab5: "<p>Competência: C4 - H23.</p>",
    crit5: "<p>Ao realizar a atividade, percebi que organizar os conteúdos em forma de resumo ou mapa mental facilitou bastante a compreensão e a memorização das informações.</p>",

    desc6: "<p>A criação de um site sobre o campo magnético da Terra, os fenômenos das auroras austrais e boreais, e como esses temas estão relacionados ao eletromagnetismo estudados em sala de aula.</p>",
    hab6: "<p>Não Informado.</p>",
    crit6: "<p>Ao desenvolver o site, percebi que organizar as informações de forma clara e visual ajudou a compreender melhor a relação entre o campo magnético da Terra, as auroras e os conceitos de eletromagnetismo estudados em sala.</p>"
  };

  conteudo.innerHTML = textos[tipo];

  // Marca apenas o botão ativo dentro do card clicado
  const nav = elemento.parentElement;
  const itens = nav.querySelectorAll("li");
  itens.forEach(li => li.classList.remove("ativo"));
  elemento.classList.add("ativo");
}
