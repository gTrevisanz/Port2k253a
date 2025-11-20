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
  };

  const conteudoId = mapaIds[tipo];
  const conteudo = document.getElementById(conteudoId);

  const textos = {
    desc: "<p>Elaborar a documentação de uma hamburgueria fictícia, incluindo logo, nome da loja, requisitos funcionais e não-funcionais, além das regras de negócio, desenvolvendo habilidades de planejamento, organização de ideias e estruturação de projetos.</p>",
    hab: "<p>Habilidades trabalhadas: H4, H7, H8.</p>",
    crit: "<p>A atividade foi importante para entender melhor os requisitos funcionais, não funcionais e as regras de negócio, e como eles ajudam a organizar um projeto. Me desculpa pelo nome da minha hamburgueria.</p>",

    desc1: "<p>Avaliar o conhecimento dos alunos por meio das entregas e apresentações das etapas de modelagem do projeto, aplicando na prática os conteúdos estudados, como brainstorm, guia de marca, wireframe, requisitos e regras de negócio.</p>",
    hab1: "<p>Habilidades trabalhadas: H1, H2, H3, H4, H6, H7</p>",
    crit1: "<p>Achei a atividade desafiadora, mas muito útil. Foi legal ver como cada etapa do projeto se conecta e ajuda a construir algo completo. Aprendi bastante colocando em prática o que vimos em aula. </p>",

    desc2: "<p>Na etapa seguinte do nosso Projeto SA, a proposta foi desenvolver o design inicial do nosso site e aplicativo, criando protótipos visuais que representassem a estrutura e a aparência das plataformas.</p>",
    hab2: "<p>Habilidades trabalhadas: H1 e H7</p>",
    crit2: "<p>Gostei bastante de trabalhar no Figma, pois pude explorar a criação de layouts e protótipos de forma prática e visual, tornando a experiência do projeto mais interessante. </p>",

    desc3: "<p>Desenvolvimento de um site acompanhado de documentação técnica focada na identificação e correção de bugs.</p>",
    hab3: "<p>Habilidades trabalhadas: C1 e H1, H3, H5, H6, H7 e H10</p>",
    crit3: "<p>Gostei de criar o site, mas documentar os bugs foi a parte mais trabalhosa.</p>",
  };

  conteudo.innerHTML = textos[tipo];

  const nav = elemento.parentElement;
  const itens = nav.querySelectorAll("li");
  itens.forEach(li => li.classList.remove("ativo"));
  elemento.classList.add("ativo");
}
