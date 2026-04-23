const nomes = [
    "Ana", "Bruno", "Carlos", "Daniel", "Eduardo",
    "Fernanda", "Gabriel", "Helena", "Igor", "Juliana"
  ];
  
  function sortearEquipes() {
    let embaralhado = [...nomes];
  
    // Embaralhar array
    embaralhado.sort(() => Math.random() - 0.5);
  
    const equipeA = embaralhado.slice(0, 5);
    const equipeB = embaralhado.slice(5, 10);
  
    console.log("Equipe A:", equipeA);
    console.log("Equipe B:", equipeB);
  }
  
  sortearEquipes();