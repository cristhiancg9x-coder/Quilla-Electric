// Tema de Navidad: guirnalda, gorro en el logo, nieve en la portada y música opcional.
// Se apaga solo desde el 7 de enero de 2027; después se pueden borrar este archivo,
// navidad.css y la línea que carga este script en cada página.
(() => {
    const FIN = new Date(2027, 0, 7);
    if (new Date() >= FIN) return;

    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = '/navidad.css?v=2';
    document.head.appendChild(css);
    document.documentElement.classList.add('navidad');

    function iniciar() {
        document.querySelectorAll('.hero').forEach((hero) => {
            const nieve = document.createElement('div');
            nieve.className = 'navidad-nieve';
            nieve.setAttribute('aria-hidden', 'true');
            hero.prepend(nieve);
        });
        crearPromo();
        crearBotonMusica();
    }

    // ---------- Promoción de fiestas: 10 % en mano de obra hasta el 6 de enero ----------
    function crearPromo() {
        const hero = document.querySelector('.hero-content');
        if (!hero) return;
        const texto = encodeURIComponent('Hola Quilla Electric, quiero cotizar con la promo de Navidad y Año Nuevo (10% en mano de obra).');
        const promo = document.createElement('aside');
        promo.className = 'navidad-promo';
        promo.setAttribute('aria-label', 'Promoción de Navidad y Año Nuevo');
        promo.innerHTML =
            '<p class="navidad-promo-titulo">🎄 Promo Navidad y Año Nuevo</p>' +
            '<p><strong>10% de descuento en la mano de obra</strong> en los trabajos que cotices hasta el 6 de enero.</p>' +
            '<a class="navidad-promo-boton" href="https://wa.me/51902330555?text=' + texto + '" target="_blank" rel="noopener">Pedir la promo por WhatsApp</a>';
        hero.appendChild(promo);
    }

    // ---------- Música: «Jingle Bells» (dominio público) con sonido de campanas ----------
    // No suena sola: solo cuando la persona toca el botón.
    const NOTAS = { C: 523.25, D: 587.33, E: 659.25, F: 698.46, G: 783.99 };
    const MELODIA = [
        ['E', 1], ['E', 1], ['E', 2], ['E', 1], ['E', 1], ['E', 2],
        ['E', 1], ['G', 1], ['C', 1.5], ['D', 0.5], ['E', 4],
        ['F', 1], ['F', 1], ['F', 1.5], ['F', 0.5], ['F', 1], ['E', 1], ['E', 1], ['E', 0.5], ['E', 0.5],
        ['E', 1], ['D', 1], ['D', 1], ['E', 1], ['D', 2], ['G', 2],
        ['E', 1], ['E', 1], ['E', 2], ['E', 1], ['E', 1], ['E', 2],
        ['E', 1], ['G', 1], ['C', 1.5], ['D', 0.5], ['E', 4],
        ['F', 1], ['F', 1], ['F', 1], ['F', 1], ['F', 1], ['E', 1], ['E', 1], ['E', 0.5], ['E', 0.5],
        ['G', 1], ['G', 1], ['F', 1], ['D', 1], ['C', 4]
    ];
    const PULSO = 0.3; // segundos por tiempo
    const PAUSA = 2;   // segundos de silencio entre vueltas

    let ctx = null;
    let volumen = null;
    let siguiente = null;

    function campana(frecuencia, inicio) {
        // Varias ondas que se apagan solas: suena como una campanita
        [[1, 1], [2, 0.45], [3, 0.2], [4.2, 0.1]].forEach(([multiplo, fuerza]) => {
            const osc = ctx.createOscillator();
            const env = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.value = frecuencia * multiplo;
            env.gain.setValueAtTime(0.0001, inicio);
            env.gain.exponentialRampToValueAtTime(fuerza, inicio + 0.01);
            env.gain.exponentialRampToValueAtTime(0.0001, inicio + 1.3 / multiplo);
            osc.connect(env).connect(volumen);
            osc.start(inicio);
            osc.stop(inicio + 1.4);
        });
    }

    function tocarVuelta() {
        let t = ctx.currentTime + 0.1;
        MELODIA.forEach(([nota, tiempos]) => {
            campana(NOTAS[nota], t);
            t += tiempos * PULSO;
        });
        const duracion = t - ctx.currentTime + PAUSA;
        siguiente = setTimeout(tocarVuelta, duracion * 1000);
    }

    function encender() {
        if (!ctx) {
            const Contexto = window.AudioContext || window.webkitAudioContext;
            if (!Contexto) return false;
            ctx = new Contexto();
        }
        ctx.resume();
        volumen = ctx.createGain();
        volumen.gain.value = 0.09;
        volumen.connect(ctx.destination);
        tocarVuelta();
        return true;
    }

    function apagar() {
        clearTimeout(siguiente);
        if (volumen && ctx) {
            volumen.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.05);
            const viejo = volumen;
            setTimeout(() => viejo.disconnect(), 400);
        }
        volumen = null;
    }

    function crearBotonMusica() {
        const boton = document.createElement('button');
        boton.type = 'button';
        boton.className = 'navidad-musica';
        boton.setAttribute('aria-pressed', 'false');
        boton.innerHTML =
            '<span class="navidad-musica-icono" aria-hidden="true">🔔</span>' +
            '<span class="navidad-musica-texto"><small>¡Felices fiestas!</small><strong>Poner música</strong></span>';
        const texto = boton.querySelector('strong');

        function marcar(sonando) {
            boton.setAttribute('aria-pressed', String(sonando));
            texto.textContent = sonando ? 'Quitar música' : 'Poner música';
            boton.setAttribute('aria-label', sonando ? 'Quitar música navideña' : 'Poner música navideña');
        }
        marcar(false);

        boton.addEventListener('click', () => {
            const sonando = boton.getAttribute('aria-pressed') === 'true';
            if (sonando) {
                apagar();
                marcar(false);
            } else if (encender()) {
                marcar(true);
                if (window.gtag) window.gtag('event', 'musica_navidad');
            }
        });

        // Si la persona cambia de pestaña, la música se detiene
        document.addEventListener('visibilitychange', () => {
            if (document.hidden && boton.getAttribute('aria-pressed') === 'true') {
                apagar();
                marcar(false);
            }
        });

        document.body.appendChild(boton);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', iniciar);
    } else {
        iniciar();
    }
})();
