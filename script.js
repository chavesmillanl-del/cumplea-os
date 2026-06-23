const screen1 = document.getElementById("screen1");
const screen2 = document.getElementById("screen2");
const screen3 = document.getElementById("screen3");
const screen4 = document.getElementById("screen4");

const btnStart = document.getElementById("btnStart");
const btnBlow = document.getElementById("btnBlow");

const cakeMessage = document.getElementById("cakeMessage");

const base = document.getElementById("base");
const middle = document.getElementById("middle");
const topCake = document.getElementById("top");
const icing = document.getElementById("icing");

const candles = document.querySelectorAll(".candle");
const wishMessage = document.getElementById("wishMessage");

let candlesActivated = 0;

/* =========================
   INICIAR SORPRESA
========================= */

btnStart.addEventListener("click", () => {

    screen1.classList.remove("active");
    screen2.classList.add("active");

    buildCake();

});

/* =========================
   CONSTRUIR PASTEL
========================= */

function buildCake() {

    const steps = [

        {
            element: base,
            message: "🎂 Todo cumpleaños necesita un buen pastel..."
        },

        {
            element: middle,
            message: "✨ Y también algunos buenos deseos..."
        },

        {
            element: topCake,
            message: "🎈 Ya casi está listo..."
        },

        {
            element: icing,
            message: "😊 Creo que quedó bastante bien."
        }

    ];

    let index = 0;

    function nextStep() {

        if (index < steps.length) {

            const step = steps[index];

            step.element.classList.add("fadeIn");
            step.element.style.opacity = "1";

            cakeMessage.textContent = step.message;

            index++;

            setTimeout(nextStep, 1800);

        } else {

            cakeMessage.textContent =
                "🕯️ Ahora viene la parte más importante...";

            setTimeout(() => {

                screen2.classList.remove("active");
                screen3.classList.add("active");

            }, 2500);
        }
    }

    nextStep();
}

/* =========================
   MENSAJES DE LAS VELAS
========================= */

const candleMessages = [

`🎂 Rochi, la verdad quería decirte algo.

Eres y seguirás siendo una de las personas más importantes de mi vida.

Aunque a veces no hablemos mucho, eso no cambia el cariño que te tengo.`,

`✨ Sé que últimamente no hablamos tan seguido como antes.

Pero igual quise hacerte esta pequeña sorpresa para que recuerdes que te quiero un montón.

Y que siempre voy a desearte lo mejor.`,

`🎈 Espero que este nuevo año te traiga muchas cosas bonitas.

Que cumplas muchas metas, que seas muy feliz y que nunca pierdas esa forma de ser que te hace tan especial.`

];

/* =========================
   ACTIVAR VELAS
========================= */

candles.forEach((candle, index) => {

    candle.addEventListener("click", () => {

        // Evitar que la misma vela se active dos veces
        if (candle.classList.contains("active")) return;

        candle.classList.add("active");

        // Mostrar mensaje correspondiente
        wishMessage.textContent = candleMessages[index];

        candlesActivated++;

        // Cuando las 3 velas estén activadas
        if (candlesActivated === 3) {

            btnBlow.disabled = false;

        }

    });

});

/* =========================
   SOPLAR VELAS
========================= */

btnBlow.addEventListener("click", () => {

    // Mostrar mensaje final antes de pasar a la última pantalla

    wishMessage.innerHTML = `
    🎉 Antes de terminar, solo quería decirte algo más.<br><br>

    Hice esta pequeña sorpresa con mucho cariño.<br><br>

    Puede que no sea el mejor regalo del mundo, pero quería sacarte una sonrisa en tu día.<br><br>

    Gracias por ser una persona tan importante para mí.<br><br>

    Ahora sí... feliz cumpleaños, Rochi. 🎂
    `;

    // Apagar velas

    candles.forEach(candle => {
        candle.classList.add("blown");
    });

    // Esperar para que lea el mensaje

    setTimeout(() => {

        screen3.classList.remove("active");
        screen4.classList.add("active");

    }, 12000); // 12 segundos para leer tranquilamente

});