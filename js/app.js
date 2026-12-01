// Filtro de búsqueda del menú de MesaClick.
function normalizarTexto(texto) {
  return texto.normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ");
}

function filtrarLista(textoBusqueda, elementos) {
  const consulta = normalizarTexto(textoBusqueda);
  let coincidencias = 0;

  for (const elemento of elementos) {
    const coincide = normalizarTexto(elemento.textContent).includes(consulta);
    elemento.hidden = !coincide;
    coincidencias += Number(coincide);
  }

  return coincidencias;
}

function activarBuscador(buscador, lista, mensaje) {
  const campo = buscador.querySelector("input");
  const platos = lista.querySelectorAll("li");

  function actualizarResultados(evento) {
    const coincidencias = filtrarLista(evento.currentTarget.value, platos);
    mensaje.textContent = coincidencias === 0 ? "No se encontraron platos." : "";
  }

  campo.addEventListener("input", actualizarResultados);
  buscador.hidden = false;
}

document.addEventListener("DOMContentLoaded", () => {
  const buscador = document.querySelector("#buscador-menu");
  const lista = document.querySelector("#lista-platos");
  const mensaje = document.querySelector("#sin-resultados");

  if (buscador && lista && mensaje) {
    activarBuscador(buscador, lista, mensaje);
  }
});
