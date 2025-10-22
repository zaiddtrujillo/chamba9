const pastel = document.getElementById("pastel1");
const panel = document.getElementById("panel");
const cerrar = document.getElementById("cerrar");

pastel.addEventListener("click", mostrarReceta);
cerrar.addEventListener("click", cerrarReceta);

function mostrarReceta() {
    panel.classList.remove("oculto");
}

function cerrarReceta() {
    panel.classList.add("oculto");
}
