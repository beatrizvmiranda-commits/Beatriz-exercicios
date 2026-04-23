document.querySelector("#btnTemp").addEventListener("click", function(e){
    e.preventDefault();
  
    let temp = Number(document.querySelector("#temp").value);
    let tipo = document.querySelector("#tipo").value;
    let resultado;
  
    if(tipo === "CtoF"){
      resultado = (temp * 9/5) + 32;
    } else {
      resultado = (temp - 32) * 5/9;
    }
  
    document.querySelector("#resultadoTemp").innerText =
      `Resultado: ${resultado.toFixed(2)}`;
  });