const miniaturas = document.querySelectorAll(".miniatura-item");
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

    if (indice >= miniaturas.length) 
         {
        indice = 0;
         }

    if (indice < 0) 
         {
        indice = miniaturas.length - 1;
         }

    indiceActual = indice;

    const miniaturaActual = miniaturas[indiceActual];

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

        const indice = Number (miniatura.dataset.indice);
        mostrarimagen(indice);
    });

});

