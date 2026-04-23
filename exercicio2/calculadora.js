document.querySelector("#btnCalc").addEventListener("click", function(e){
    e.preventDefault();
  
    let n1 = Number(document.querySelector("#num1").value);
    let n2 = Number(document.querySelector("#num2").value);
    let op = document.querySelector("#operacao").value;
    let resultado;
  
    if(op === "+"){
      resultado = n1 + n2;
    } else if(op === "-"){
      resultado = n1 - n2;
    } else if(op === "*"){
      resultado = n1 * n2;
    } else if(op === "/"){
      if(n2 === 0){
        document.querySelector("#resultadoCalc").innerText =
          "Erro: não é possível dividir por zero";
        return;
      }
      resultado = n1 / n2;
    }
  
    document.querySelector("#resultadoCalc").innerText =
      `Resultado: ${resultado}`;
  });