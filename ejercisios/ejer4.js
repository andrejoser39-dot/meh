const estudiante = {
  nombre: "Laura",
  notas: [4.0, 3.9, 4.2]
};

const actualizarNotas = (estudiante, ...nuevasNotas) => {
  return {
    ...estudiante,
    notas: [...estudiante.notas, ...nuevasNotas] // Combinamos notas viejas con las nuevas
  };
}
const estudianteActualizado = actualizarNotas(estudiante, 4.5, 3.0);
console.log("--- Comprobación de Inmutabilidad ---");
console.log("Estudiante Original:", estudiante);
console.log("Estudiante Actualizado:", estudianteActualizado);


console.log("¿Es el mismo objeto?:", estudiante === estudianteActualizado); // falso
console.log("¿Es el mismo arreglo de notas?:", estudiante.notas === estudianteActualizado.notas); // falso