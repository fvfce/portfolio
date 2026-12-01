const botonMenu = document.getElementById("boton-menu");
const menu = document.getElementById("nav-movil");

botonMenu.addEventListener("click", () => {
    const abierto = menu.classList.toggle("menu-abierto");

    botonMenu.classList.toggle("boton-activo", abierto);
    botonMenu.setAttribute("aria-expanded", String(abierto));
});

// Al elegir una opción, cerramos el menú para dejar ver la sección destino
menu.querySelectorAll("a").forEach((enlace) => {
    enlace.addEventListener("click", () => {
        menu.classList.remove("menu-abierto");
        botonMenu.classList.remove("boton-activo");
        botonMenu.setAttribute("aria-expanded", "false");
    });
});

// También se puede cerrar con la tecla Escape
document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && menu.classList.contains("menu-abierto")) {
        menu.classList.remove("menu-abierto");
        botonMenu.classList.remove("boton-activo");
        botonMenu.setAttribute("aria-expanded", "false");
    }
});

// ===== Aparición de secciones al hacer scroll =====
// La presentación/título se mantiene visible; el resto aparece al entrar en viewport.
const revealConfig = [
    { selector: "#sobre-mi h2", animation: "reveal-left" },
    { selector: "#sobre-mi .contenido p", animation: "reveal-up", stagger: 150 },
    { selector: "#proyectos h2", animation: "reveal-up" },
    { selector: "#proyectos .card:not(.card-destacada)", animation: "reveal-up", stagger: 150 },
    { selector: "#proyectos .card-destacada", animation: "reveal-right" },
    { selector: "#habilidades details", animation: "reveal-zoom", stagger: 120 },
];

const revealElements = [];

revealConfig.forEach(({ selector, animation, stagger = 0 }) => {
    document.querySelectorAll(selector).forEach((elemento, index) => {
        elemento.classList.add("reveal", animation);
        if (stagger) {
            elemento.style.setProperty("--reveal-delay", `${index * stagger}ms`);
        }
        revealElements.push(elemento);
    });
});

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                // Muestra al entrar y oculta al salir para reanimar al subir o bajar
                entry.target.classList.toggle("visible", entry.isIntersecting);
            });
        },
        {
            threshold: 0.15,
            rootMargin: "0px 0px -8% 0px", // Dispara un poco antes de entrar del todo
        }
    );

    revealElements.forEach((elemento) => observer.observe(elemento));
} else {
    // Fallback: si no hay soporte, mostrar todo sin animación
    revealElements.forEach((elemento) => elemento.classList.add("visible"));
}
