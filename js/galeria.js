const miniaturas = Array.from(document.querySelectorAll(".miniatura-item"));
const filtros = document.querySelectorAll(".filtro-galeria");
let miniaturasVisibles = miniaturas;
const btnsiguiente = document.querySelector("#btn-siguiente");
const btnanterior = document.querySelector("#btn-anterior");
const imagenPrincipal = document.querySelector("#imagen-principal");
const tituloimagen = document.querySelector ("#titulo-imagen");
const descripcionimagen = document.querySelector ("#descripcion-imagen");

let indiceActual = 0;

btnsiguiente.addEventListener("click", function ()
{
    mostrarimagen(indiceActual + 1);

});

btnanterior.addEventListener("click", function ()
{
    mostrarimagen(indiceActual - 1);
});


function mostrarimagen(indice){

    if (indice >= miniaturasVisibles.length)
         {
        indice = 0;
         }

    if (indice < 0)
         {
        indice = miniaturasVisibles.length - 1;
         }

    indiceActual = indice;

    const miniaturaActual = miniaturasVisibles[indiceActual];

    miniaturas.forEach(function(miniatura)
    {
        miniatura.classList.remove("activa");
    });

    miniaturaActual.classList.add("activa");

    imagenPrincipal.src = miniaturaActual.dataset.src;
    tituloimagen.textContent = miniaturaActual.dataset.titulo;
    descripcionimagen.textContent = miniaturaActual.dataset.descripcion;
    imagenPrincipal.alt = miniaturaActual.querySelector("img").alt;

};

miniaturas.forEach(function(miniatura)
{
    miniatura.addEventListener("click", function()
    {

        const indice = miniaturasVisibles.indexOf(miniatura);
        mostrarimagen(indice);
    });

});

filtros.forEach((filtro) => {
    filtro.setAttribute("aria-pressed", String(filtro.classList.contains("activo")));
    filtro.addEventListener("click", () => {
        const categoria = filtro.dataset.categoria;
        filtros.forEach((opcion) => {
            const activo = opcion === filtro;
            opcion.classList.toggle("activo", activo);
            opcion.setAttribute("aria-pressed", String(activo));
        });

        miniaturasVisibles = miniaturas.filter((miniatura) => {
            const coincide = categoria === "todas" || miniatura.dataset.categoria === categoria;
            miniatura.hidden = !coincide;
            return coincide;
        });

        btnanterior.disabled = miniaturasVisibles.length < 2;
        btnsiguiente.disabled = miniaturasVisibles.length < 2;
        mostrarimagen(0);
    });
});
