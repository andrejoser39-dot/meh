const persona = {
  nombre: 'Tony',
  edad: 45,
  clave: 'Ironman'
};

function saludar({ nombre, edad, clave }) {
  console.log(`Hola, mi nombre es ${nombre} y tengo ${edad} años`);
  console.log(`Mi clave es ${clave}`);
}

saludar(persona);