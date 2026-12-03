// ====================================
// A07 CARPLAY - FUNCIONES PRINCIPALES
// ====================================

document.addEventListener("DOMContentLoaded", () => {

// RELOJ DIGITAL
function actualizarReloj() {
const reloj = document.getElementById("clock");

if (reloj) {
reloj.textContent = new Date().toLocaleTimeString("es-MX", {
hour: "2-digit",
minute: "2-digit",
second: "2-digit"
});
}
}

actualizarReloj();
setInterval(actualizarReloj, 1000);

// BOTÓN DE MÚSICA
const musica = document.querySelector('[data-action="music"]');

if (musica) {
musica.addEventListener("click", () => {
alert("A07 CarPlay - Música");
});
}

// BOTÓN DE JUEGOS
const juegos = document.querySelector('[data-action="games"]');

if (juegos) {
juegos.addEventListener("click", () => {
alert("A07 CarPlay - Juegos");
});
}

// MENSAJE DE INICIO
console.log("A07 CarPlay iniciado correctamente");

});
