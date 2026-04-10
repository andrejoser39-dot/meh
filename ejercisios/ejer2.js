const productos = ["teclado", "mouse", "pantalla"];
const productos2 = [...productos, "parlantes", "webcam"];
function agregarProducto(producto) {
  productos.push(producto);
}
console.log(productos);
console.log(productos2);
agregarProducto("auriculares");
console.log(productos);