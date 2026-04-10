const agregarItems = (lista, ...items) => {
  return [...lista, ...items];
};
const obtenerInfo = (item) => {
  try {
    // Intentamos destructurar las propiedades necesarias
    const { id, nombre, precio } = item;
    if (id === undefined || nombre === undefined || precio === undefined) {
      throw new Error("La información del ítem está incompleta. Se requiere id, nombre y precio.");
    }

    console.log(`[ID: ${id}] Producto: ${nombre} - Precio: $${precio}`);

  } catch (error) {
    // Capturamos el error y mostramos el mensaje personalizado
    console.error(`!!! Error de Inventario: ${error.message}`);
  }
};
const inventarioInicial = [
  { id: 1, nombre: "Teclado", precio: 25 },
  { id: 2, nombre: "Mouse", precio: 15 }
];

// Agregando nuevos ítems (Inmutabilidad)
const nuevoInventario = agregarItems(
  inventarioInicial,
  { id: 3, nombre: "Monitor", precio: 150 },
  { id: 4, nombre: "Cámara", precio: 60 }
);

console.log("--- Reporte de Inventario ---");
// Probando obtenerInfo con éxito
obtenerInfo(nuevoInventario[2]); // Monitor

// Probando obtenerInfo con error (falta el precio)
obtenerInfo({ id: 5, nombre: "Micrófono" });

// Comprobación de inmutabilidad
console.log("\n¿El inventario inicial cambió?:", inventarioInicial.length === nuevoInventario.length ? "Sí" : "No");