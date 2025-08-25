function mostrarConteudo(tipo, elemento) {
  const mapaIds = {
    desc: "conteudo",
    hab: "conteudo",
    crit: "conteudo",
  };

  const conteudoId = mapaIds[tipo];
  const conteudo = document.getElementById(conteudoId);

  const textos = {
    desc: "<p>Introduzir o estudo da geopolítica de forma leve e interativa, incentivando a comparação entre diferentes países por meio de jogos e apresentações em dupla, promovendo a compreensão das realidades geográficas, políticas e sociais das nações no cenário mundial.</p>",
    hab: "<p>Não informado.</p>",
    crit: "<p>Achei a atividade interessante porque me ajudou a entender melhor como a IoT está presente em várias áreas do nosso dia a dia.</p>",
  };

  conteudo.innerHTML = textos[tipo];

  const nav = elemento.parentElement;
  const itens = nav.querySelectorAll("li");
  itens.forEach(li => li.classList.remove("ativo"));
  elemento.classList.add("ativo");
}
