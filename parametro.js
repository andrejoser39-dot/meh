//const arreglo = [];
//arreglo.push(1);
//arreglo.push(2);
//arreglo.push(3);
//arreglo.push(4);
//arreglo.push(5);
//arreglo.push(6);

function promedio(...notas) {
  let resultado = 0;
  let promedio = 0;
  for (let nota of notas) {
    resultado += nota;
  }
  promedio = resultado / notas.length;
  console.log(promedio);
 
}
promedio(4.5, 4.6, 4.7, 4.8, 4.9, 5.0);