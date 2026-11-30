
/*
 * animatio.js
 * Fondo de líneas topográficas animadas.
 */

(function (global) {
    "use strict";

    function initTopographicAnimation(options = {}) {

        const canvas = document.querySelector(
            options.canvas || "#topographic-background"
        );

        if (!canvas) {
            console.error("No se encontró el canvas.");
            return;
        }

        const ctx = canvas.getContext("2d");

        // CONFIGURACIÓN
        const settings = {
            background: options.background || "#f4f4f4",
            lineColor: options.lineColor || "#777777",
            lineWidth: options.lineWidth ?? 1.15,
            speed: options.speed ?? 0.00022,
            groups: options.groups ?? 8,
            ringsPerGroup: options.ringsPerGroup ?? 7
        };

        let width;
        let height;
        let dpr;
        let startTime = 0;
        let animationId;

        // GENERADOR ALEATORIO
        const random = (min, max) =>
            Math.random() * (max - min) + min;

        // CREAR GRUPOS DE ONDAS
        const groups = Array.from(
            { length: settings.groups },
            () => ({
                x: random(-0.08, 1.08),
                y: random(-0.08, 1.08),
                scale: random(0.13, 0.30),
                phase: random(0, Math.PI * 2),
                speed: random(0.65, 1.25),
                seed: random(0.7, 1.8),
                stretchX: random(0.8, 1.8),
                stretchY: random(0.65, 1.35)
            })
        );

        // AJUSTAR TAMAÑO
        function resize() {

            width = window.innerWidth;
            height = window.innerHeight;

            dpr = Math.min(window.devicePixelRatio || 1, 2);

            canvas.width = width * dpr;
            canvas.height = height * dpr;

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        // DIBUJAR UNA ONDA
        function drawContour(group, time, ring) {

            const progress = ring / settings.ringsPerGroup;

            const radius =
                group.scale * Math.min(width, height) *
                (0.28 + progress * 1.05);

            const centerX =
                group.x * width +
                Math.sin(time * group.speed + group.phase) * 18;

            const centerY =
                group.y * height +
                Math.cos(time * group.speed * 0.8 + group.phase) * 14;

            ctx.beginPath();

            const points = 120;

            for (let i = 0; i <= points; i++) {

                const angle = (i / points) * Math.PI * 2;

                // DEFORMACIÓN DE LAS CURVAS
                const waveA = Math.sin(
                    angle * 3 + group.phase + time * 0.7
                );

                const waveB = Math.cos(
                    angle * 5 - group.phase * 0.6 + time * 0.45
                );

                const waveC = Math.sin(
                    angle * 2 + group.seed + time * 0.3
                );

                const distortion =
                    1 +
                    waveA * 0.075 +
                    waveB * 0.045 +
                    waveC * 0.035;

                const currentRadius = radius * distortion;

                const x =
                    centerX +
                    Math.cos(angle) * currentRadius * group.stretchX;

                const y =
                    centerY +
                    Math.sin(angle) * currentRadius * group.stretchY;

                if (i === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            }

            ctx.closePath();

            // COLOR Y TRANSPARENCIA
            ctx.strokeStyle = settings.lineColor;
            ctx.globalAlpha = 0.16 + (1 - progress) * 0.18;
            ctx.lineWidth = settings.lineWidth;

            ctx.stroke();

            ctx.globalAlpha = 1;
        }

        // ANIMACIÓN PRINCIPAL
        function animate(timestamp) {

            if (!startTime) startTime = timestamp;

            const elapsed = timestamp - startTime;
            const time = elapsed * settings.speed;

            // FONDO
            ctx.clearRect(0, 0, width, height);

            ctx.fillStyle = settings.background;
            ctx.fillRect(0, 0, width, height);

            // DIBUJAR GRUPOS
            groups.forEach(group => {

                for (
                    let ring = 0;
                    ring < settings.ringsPerGroup;
                    ring++
                ) {
                    drawContour(group, time, ring);
                }

            });

            animationId = requestAnimationFrame(animate);
        }

        // INICIAR ANIMACIÓN
        resize();

        window.addEventListener("resize", resize);

        animationId = requestAnimationFrame(animate);

        // DETENER ANIMACIÓN
        return function stopAnimation() {

            cancelAnimationFrame(animationId);

            window.removeEventListener("resize", resize);
        };
    }

    global.initTopographicAnimation = initTopographicAnimation;

})(window);
