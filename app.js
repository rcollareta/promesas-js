// function serverConexion(miliSegundos) {
//   return new Promise((res) => setTimeout(res, miliSegundos));
// }

// async function iniciarServidor() {
//   console.log("Iniciando...");
//   await serverConexion(2000);
//   console.log("Listooo!!!");
// }

// iniciarServidor();

const productos = { nombre: "monitor", precio: 1200 };

function getProducts() {
  return new Promise((res) => {
    res(productos);
  });
}
