const paes = ["Pão francês", "Pão integral", "Brioche"];
const carnes = ["Carne bovina", "Frango", "Hambúrguer"];
const queijos = ["Mussarela", "Cheddar", "Prato"];
const bebidas = ["Refrigerante", "Suco", "Água"];

function sorteio(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function gerarCombo() {
  const combo = `
Seu combo de hoje é:
${sorteio(paes)} com ${sorteio(carnes)},
Queijo ${sorteio(queijos)} e Bebida ${sorteio(bebidas)}
  `;

  console.log(combo);
}

gerarCombo();