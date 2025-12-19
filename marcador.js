const puntos = {
    1: 0,
    2: 0
};

const puntos1 = document.getElementById("puntos1");
const puntos2 = document.getElementById("puntos2");
const historial = document.getElementById("lista-historial");

const equipo1Div = document.getElementById("equipo1");
const equipo2Div = document.getElementById("equipo2");

// Sumar puntos
document.querySelectorAll("button[data-equipo]").forEach(boton => {
    boton.addEventListener("click", () => {
        const equipo = boton.dataset.equipo;
        const suma = parseInt(boton.dataset.suma);

        puntos[equipo] += suma;

        actualizarMarcador();
        añadirHistorial(equipo, suma);
        actualizarColores();
    });
});

// Actualiza marcador
function actualizarMarcador() {
    puntos1.textContent = puntos[1];
    puntos2.textContent = puntos[2];
}

// Historial
function añadirHistorial(equipo, suma) {
    const li = document.createElement("li");
    li.textContent = `Equipo ${equipo} +${suma} → ${puntos[1]} - ${puntos[2]}`;
    historial.prepend(li);
}

// Colores del líder
function actualizarColores() {
    equipo1Div.classList.remove("lider");
    equipo2Div.classList.remove("lider");

    if (puntos[1] > puntos[2]) {
        equipo1Div.classList.add("lider");
    } else if (puntos[2] > puntos[1]) {
        equipo2Div.classList.add("lider");
    }
}

// Reset
document.getElementById("reset").addEventListener("click", () => {
    puntos[1] = 0;
    puntos[2] = 0;
    historial.innerHTML = "";
    actualizarMarcador();
    actualizarColores();
});
