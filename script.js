const btotonActivador = document.getElementById("boton-menu");
const menu = document.getElementById("nav-movil");

let activo = true

btotonActivador.addEventListener("click", () => {
    menu.style.display = activo ? "flex" : "none";

    btotonActivador.classList.toggle("boton-activo");

    activo = !activo;
});