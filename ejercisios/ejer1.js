// Asegúrate de que el nombre coincida: registrarUsuarios
function registrarUsuarios(usuarioPrincipal, ...usuarioSecundario) {

  // Extraemos nombre y edad del argumento que entra
  const { nombre, edad } = usuarioPrincipal;

  // Contamos cuántos llegaron en el parámetro rest
  const cantidadAdicionales = usuarioSecundario.length;

  console.log(`Usuario principal: ${nombre}, Edad: ${edad} — Usuarios adicionales registrados: ${cantidadAdicionales}`);
}

// Llamada a la función
registrarUsuarios(
  { nombre: "Pedro", edad: 30 }, // Este entra como usuarioPrincipal
  { nombre: "Luis", edad: 22 },  // Estos entran en el arreglo ...usuarioSecundario
  { nombre: "Marta", edad: 25 }
);