function mostrarDireccion() {
  const direccion = {
    ciudad: "bogota",
    pais: "colombia"
  };
  console.log(`Dirección: ${direccion.ciudad}, ${direccion.pais}`);
}
try {
  mostrarDireccion();
}
catch (error) {
  console.error("Error al mostrar la dirección:", error);
} 