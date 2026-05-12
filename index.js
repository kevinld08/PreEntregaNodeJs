const metodo = process.argv[2];
const recurso = process.argv[3];

const title = process.argv[4];
const price = process.argv[5];
const category = process.argv[6];

async function obtenerProducto() {
  const response = await fetch("https://fakestoreapi.com/products");
  const productos = await response.json();
  console.log(productos);
}

async function obtenerProductoPorId(id) {
  const response = await fetch(`https://fakestoreapi.com/products/${id}`);
  const producto = await response.json();
  console.log(producto);
}

async function crearProducto() {
  const response = await fetch("https://fakestoreapi.com/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, price, category })
  });

  const data = await response.json();
  console.log(data);
}

async function eliminarProducto(id) {
  const response = await fetch(`https://fakestoreapi.com/products/${id}`, {
    method: "DELETE"
  });

  const data = await response.json();
  console.log(data);
}

if (metodo === "GET" && recurso === "products") {

  obtenerProducto();

} else if (metodo === "GET" && recurso.startsWith("products/")) {

  const id = recurso.split("/")[1];
  obtenerProductoPorId(id);

} else if (metodo === "POST" && recurso === "products") {

  crearProducto();

} else if (metodo === "DELETE" && recurso.startsWith("products/")) {

  const id = recurso.split("/")[1];
  eliminarProducto(id);

} else {

  console.log("Comando no valido");
}