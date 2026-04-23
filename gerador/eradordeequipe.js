const classes = ["Guerreiro", "Mago", "Arqueiro"];
const armas = ["Espada", "Cajado", "Arco"];
const poderes = ["Invisibilidade", "Fogo", "Gelo"];

function sorteio(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function gerarPersonagem() {
  const personagem = `
Seu personagem é um ${sorteio(classes)}
com ${sorteio(armas)} que possui poder de ${sorteio(poderes)}.
  `;

  console.log(personagem);
}

gerarPersonagem();