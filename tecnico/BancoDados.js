
function mostrarConteudo(tipo, elemento) {
  const mapaIds = {
    desc: "conteudo",
    hab: "conteudo",
    crit: "conteudo",
  };

  const conteudoId = mapaIds[tipo];
  const conteudo = document.getElementById(conteudoId);

  const textos = {
    desc: "<p>objetivo realizar uma lista de exercícios sobre Modelo Conceitual.</p>",
    hab: "<p>>Habilidades trabalhadas: H1, H2, H3 e H4</p>",
    crit: "<p>Essa lista de exercicios foi muito boa para fixar o que aprendemos em sala de aula</p>",

  };

  conteudo.innerHTML = textos[tipo];

  const nav = elemento.parentElement;
  const itens = nav.querySelectorAll("li");
  itens.forEach(li => li.classList.remove("ativo"));
  elemento.classList.add("ativo");
}
