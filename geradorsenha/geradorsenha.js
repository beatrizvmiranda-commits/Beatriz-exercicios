function gerarSenha() {
    const letras = "abcdefghijklmnopqrstuvwxyz".split("");
    const numeros = "0123456789".split("");
    const simbolos = ["@", "#", "$", "%", "&"];
  
    const tudo = [...letras, ...numeros, ...simbolos];
  
    let senha = "";
  
    for (let i = 0; i < 8; i++) {
      const indice = Math.floor(Math.random() * tudo.length);
      senha += tudo[indice];
    }
  
    console.log("Senha gerada:", senha);
  }
  
  gerarSenha();