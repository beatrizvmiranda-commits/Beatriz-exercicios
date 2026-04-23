const frm = document.querySelector("form")
const rep = document.querySelector("h3")
    e.preventDefault();
  
    let nome = document.querySelector("#nome").value;
    let n1 = Number(document.querySelector("#nota1").value);
    let n2 = Number(document.querySelector("#nota2").value);
    let freq = Number(document.querySelector("#freq").value);
  
    let media = (n1 + n2) / 2;
    let situacao;
  
    if(freq < 75){
      situacao = "Reprovado por falta";
    } else if(media >= 7){
      situacao = "Aprovado";
    } else if(media > 4){
      situacao = "Em exame";
    } else {
      situacao = "Reprovado";
    }
  
    document.querySelector("#resultadoAluno").innerText =
      `${nome} - Média: ${media.toFixed(2)} | Situação: ${situacao}`;
  ;