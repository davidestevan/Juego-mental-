const tablero = document.getElementById("tablero");
const tiempoSpan = document.getElementById("tiempo");

// 8 IMÁGENES
let imagenes = [
    "img/car1.png",
    "img/car2.png",
    "img/car3.png",
    "img/car4.png",
    "img/car5.png",
    "img/car6.png",
    "img/car7.png",
    "img/car8.png"
];

// duplicar → 16 cartas
let cartas = [...imagenes, ...imagenes];

// mezclar
cartas.sort(() => Math.random() - 0.5);

let primera = null;
let segunda = null;
let bloqueo = false;
let tiempo = 0;

// cronómetro
setInterval(() => {
    tiempo++;
    tiempoSpan.textContent = tiempo;
}, 1000);

// crear cartas
function crearTablero() {
    tablero.innerHTML = "";

    cartas.forEach((img) => {
        const carta = document.createElement("div");
        carta.classList.add("carta");
        carta.dataset.valor = img;

        carta.addEventListener("click", voltearCarta);

        tablero.appendChild(carta);
    });
}

// voltear carta
function voltearCarta() {
    if (bloqueo) return;
    if (this.classList.contains("volteada")) return;

    this.innerHTML = `<img src="${this.dataset.valor}">`;
    this.classList.add("volteada");

    if (!primera) {
        primera = this;
    } else {
        segunda = this;
        bloqueo = true;

        if (primera.dataset.valor === segunda.dataset.valor) {
            primera = null;
            segunda = null;
            bloqueo = false;
            verificarFin();
        } else {
            setTimeout(() => {
                primera.innerHTML = "";
                segunda.innerHTML = "";
                primera.classList.remove("volteada");
                segunda.classList.remove("volteada");

                primera = null;
                segunda = null;
                bloqueo = false;
            }, 800);
        }
    }
}

// verificar victoria
function verificarFin() {
    const todas = document.querySelectorAll(".volteada");
    if (todas.length === cartas.length) {
        alert("🎉 Ganaste en " + tiempo + " segundos");
    }
}

// reiniciar
function reiniciarJuego() {
    primera = null;
    segunda = null;
    bloqueo = false;
    tiempo = 0;
    tiempoSpan.textContent = 0;

    cartas = [...imagenes, ...imagenes];
    cartas.sort(() => Math.random() - 0.5);

    crearTablero();
}

// iniciar juego
crearTablero();