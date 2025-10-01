let atletas = [
  { nome: "Cesar Abascal", notas: [10, 9.34, 8.42, 10, 7.88] },
  { nome: "Fernando Puntel", notas: [8, 10, 10, 7, 9.33] },
  { nome: "Daiane Jelinsky", notas: [7, 10, 9.5, 9.5, 8] },
  { nome: "Bruno Castro", notas: [10, 10, 10, 9, 9.5] }
];

function calcularMedias(listaAtletas) {
  listaAtletas.forEach(atleta => {
    let notasOrdenadas = [...atleta.notas].sort((a, b) => a - b);
    notasOrdenadas.shift(); 
    notasOrdenadas.pop();   
    let soma = notasOrdenadas.reduce((acc, nota) => acc + nota, 0);
    let media = soma / notasOrdenadas.length;
    console.log(
      `Atleta: ${atleta.nome}\n` +
      `Notas Obtidas: ${atleta.notas.join(",")}\n` +
      `Média Válida: ${media}\n`
    );
  });
}

calcularMedias(atletas);