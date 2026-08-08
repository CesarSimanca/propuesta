
// =========================================
// ELEMENTOS
// =========================================

const comenzarBtn =
    document.getElementById("comenzarBtn");

const pantallaInicio =
    document.getElementById("pantallaInicio");

const pantallaPregunta =
    document.getElementById("pantallaPregunta");

const pantallaMensaje =
    document.getElementById("pantallaMensaje");

const pantallaCarta =
    document.getElementById("pantallaCarta");

const pantallaDecir =
    document.getElementById("pantallaDecir");

const pantallaPropuesta =
    document.getElementById("pantallaPropuesta");

const pantallaNo =
    document.getElementById("pantallaNo");

const pantallaFinal =
    document.getElementById("pantallaFinal");

const pantallaVideo =
    document.getElementById("pantallaVideo");


const siBtn =
    document.getElementById("siBtn");

const noBtn =
    document.getElementById("noBtn");

const continuarBtn =
    document.getElementById("continuarBtn");

const propuestaBtn =
    document.getElementById("propuestaBtn");

const carta =
    document.getElementById("carta");

const siguienteBtn =
    document.getElementById("siguienteBtn");

const aceptarBtn =
    document.getElementById("aceptarBtn");

const rechazarBtn =
    document.getElementById("rechazarBtn");

const finalBtn =
    document.getElementById("finalBtn");

const volverInicioBtn =
    document.getElementById("volverInicioBtn");


// =========================================
// CONTADOR DEL PRIMER BOTÓN NO 😈
// =========================================

let intentosNo = 0;

const maxIntentosNo = 3;


// =========================================
// CAMBIAR DE PANTALLA
// =========================================

function cambiarPantalla(actual, siguiente) {

    if (!actual || !siguiente) {

        console.error(
            "No se encontró una de las pantallas."
        );

        return;
    }


    actual.classList.add("salir");


    setTimeout(function () {

        actual.style.display = "none";

        siguiente.style.display = "block";

        siguiente.classList.remove("salir");

        siguiente.classList.add("entrar");

    }, 500);

}


// =========================================
// COMENZAR 💗
// =========================================

if (comenzarBtn) {

    comenzarBtn.addEventListener(
        "click",
        function () {

            cambiarPantalla(
                pantallaInicio,
                pantallaPregunta
            );

        }
    );

}


// =========================================
// PRIMER BOTÓN NO 😈
// =========================================
// Este NO es el de la propuesta.
// Solamente escapa unas veces.
// =========================================

function escaparBoton() {

    if (intentosNo >= maxIntentosNo) {

        return;

    }


    intentosNo++;


    const tarjeta =
        pantallaPregunta.getBoundingClientRect();


    const boton =
        noBtn.getBoundingClientRect();


    const margen = 20;


    const maxX =
        tarjeta.width -
        boton.width -
        margen;


    const maxY =
        tarjeta.height -
        boton.height -
        margen;


    const x =
        Math.random() *
        Math.max(maxX, margen);


    const y =
        Math.random() *
        Math.max(maxY, margen);


    noBtn.style.position =
        "absolute";


    noBtn.style.left =
        `${x}px`;


    noBtn.style.top =
        `${y}px`;


    if (intentosNo >= maxIntentosNo) {

        setTimeout(function () {

            noBtn.style.position =
                "relative";

            noBtn.style.left =
                "";

            noBtn.style.top =
                "";

        }, 100);

    }

}


if (noBtn) {

    noBtn.addEventListener(
        "mouseenter",
        escaparBoton
    );


    noBtn.addEventListener(
        "touchstart",
        escaparBoton
    );

}


// =========================================
// SÍ DE LA PRIMERA PREGUNTA 💗
// =========================================

if (siBtn) {

    siBtn.addEventListener(
        "click",
        function () {

            cambiarPantalla(
                pantallaPregunta,
                pantallaMensaje
            );

        }
    );

}


// =========================================
// CONTINUAR 💕
// =========================================

if (continuarBtn) {

    continuarBtn.addEventListener(
        "click",
        function () {

            cambiarPantalla(
                pantallaMensaje,
                pantallaCarta
            );

        }
    );

}


// =========================================
// ABRIR CARTA 💌
// =========================================

if (carta) {

    carta.addEventListener(
        "click",
        function () {

            carta.classList.toggle(
                "abierta"
            );

        }
    );

}


// =========================================
// CONTINUAR CARTA ✨
// =========================================

if (siguienteBtn) {

    siguienteBtn.addEventListener(
        "click",
        function () {

            cambiarPantalla(
                pantallaCarta,
                pantallaDecir
            );

        }
    );

}


// =========================================
// CONTINUAR MENSAJE 💗
// =========================================

if (propuestaBtn) {

    propuestaBtn.addEventListener(
        "click",
        function () {

            cambiarPantalla(
                pantallaDecir,
                pantallaPropuesta
            );

        }
    );

}


// =========================================
// ACEPTAR PROPUESTA 💗
// =========================================

if (aceptarBtn) {

    aceptarBtn.addEventListener(
        "click",
        function () {

            cambiarPantalla(
                pantallaPropuesta,
                pantallaFinal
            );

        }
    );

}


// =========================================
// RECHAZAR PROPUESTA 💔
// =========================================
// AQUÍ es donde aparece la pantalla
// de agradecimiento.
// =========================================

if (rechazarBtn) {

    rechazarBtn.addEventListener(
        "click",
        function () {

            cambiarPantalla(
                pantallaPropuesta,
                pantallaNo
            );

        }
    );

}


// =========================================
// BOTÓN FINAL → VIDEO 💌🎵
// =========================================

if (finalBtn) {

    finalBtn.addEventListener(
        "click",
        function () {

            cambiarPantalla(
                pantallaFinal,
                pantallaVideo
            );

        }
    );

}


// =========================================
// VOLVER AL INICIO 💗
// =========================================

if (volverInicioBtn) {

    volverInicioBtn.addEventListener(
        "click",
        function () {

            // Reiniciamos el contador
            // del botón No de la primera pregunta.

            intentosNo = 0;


            // Reiniciamos la posición del botón.

            if (noBtn) {

                noBtn.style.position =
                    "";

                noBtn.style.left =
                    "";

                noBtn.style.top =
                    "";

            }


            cambiarPantalla(
                pantallaNo,
                pantallaInicio
            );

        }
    );

}
