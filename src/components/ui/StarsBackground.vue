<!--
  Fondo de estrellas interactivo.
  Adaptado a Vue a partir de "Gravity Stars" de Animate UI: https://animate-ui.com
  Copyright (c) 2025 Elliot Sutton, MIT + Commons Clause
-->
<template>
    <canvas ref="lienzo" class="cielo" aria-hidden="true" />
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, useTemplateRef, watch } from 'vue';
import { useTheme } from '@/stores/theme';

/** Ajustes: distancias en px y velocidades en px por segundo */
const AREA_POR_ESTRELLA = 7500;
const MIN_ESTRELLAS = 70;
const MAX_ESTRELLAS = 240;
const RADIO_RATON = 170;
const ATRACCION = 160;
const EMPUJE_CLIC = 420;
const UNION = 95;
const PAUSA_FUGAZ = 6;

type Estrella = {
    x: number, y: number,
    /** Deriva propia, constante */
    dx: number, dy: number,
    /** Impulso del ratón, que se va frenando */
    vx: number, vy: number,
    radio: number, color: number, destello: boolean,
    /** Las grandes están "más cerca" y se mueven más con el scroll */
    fondo: number, fase: number, ritmo: number, brillo: number,
};

const lienzo = useTemplateRef('lienzo');
const { isDark } = useTheme();
const azar = (min: number, max: number) => min + Math.random() * (max - min);
const vuelta = (v: number, max: number) => ((v % max) + max) % max;

let limpiar = () => { };

onMounted(() => {
    const canvas = lienzo.value;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)');
    let ancho = 0, alto = 0, marco = 0, antes = 0;
    const estrellas: Estrella[] = [];
    let puntos: HTMLCanvasElement[] = [];
    let destellos: HTMLCanvasElement[] = [];
    let linea = '', opacidad = 1;
    let raton: { x: number, y: number } | null = null;
    let fugaz: { x: number, y: number, vida: number } | null = null;
    let espera = 2;

    /** Cada estrella se dibuja una vez por color y luego se estampa: mucho más barato que shadowBlur */
    const sello = (color: string, puntas: boolean) => {
        const c = document.createElement('canvas');
        c.width = c.height = 64;
        const g = c.getContext('2d')!;
        g.translate(32, 32);
        g.fillStyle = color;
        const halo = g.createRadialGradient(0, 0, 0, 0, 0, 32);
        halo.addColorStop(0, color);
        halo.addColorStop(1, `${color}00`);
        g.globalAlpha = 0.35;
        g.fillStyle = halo;
        g.fillRect(-32, -32, 64, 64);
        g.globalAlpha = 1;
        g.fillStyle = color;
        g.beginPath();
        if (puntas) {
            g.moveTo(0, -28);
            g.quadraticCurveTo(3, -3, 28, 0);
            g.quadraticCurveTo(3, 3, 0, 28);
            g.quadraticCurveTo(-3, 3, -28, 0);
            g.quadraticCurveTo(-3, -3, 0, -28);
        } else {
            g.arc(0, 0, 9, 0, Math.PI * 2);
        }
        g.fill();
        return c;
    };

    /** Pasa cualquier color CSS a #rrggbb, para poder añadirle la transparencia (el build acorta #ffffff a #fff) */
    const hex = (color: string) => {
        ctx.fillStyle = color;
        return String(ctx.fillStyle);
    };

    const leerColores = () => {
        const css = getComputedStyle(canvas);
        const leer = (v: string) => hex(css.getPropertyValue(v).trim());
        const colores = ['--estrella-1', '--estrella-2', '--estrella-3'].map(leer);
        puntos = colores.map((c) => sello(c, false));
        destellos = colores.map((c) => sello(c, true));
        linea = leer('--constelacion');
        opacidad = Number(css.getPropertyValue('--opacidad')) || 1;
    };

    const crear = (): Estrella => {
        const fondo = Math.random() ** 2;
        const rumbo = azar(0, Math.PI * 2);
        const paso = azar(3, 9);
        return {
            x: azar(0, ancho), y: azar(0, alto),
            dx: Math.cos(rumbo) * paso, dy: Math.sin(rumbo) * paso,
            vx: 0, vy: 0,
            radio: 0.8 + fondo * 1.7, color: Math.floor(azar(0, 3)), destello: fondo > 0.55,
            fondo, fase: azar(0, Math.PI * 2), ritmo: azar(0.6, 1.8), brillo: 0,
        };
    };

    const enPantalla = (e: Estrella) => vuelta(e.y - window.scrollY * (0.04 + e.fondo * 0.18), alto);

    const mover = (dt: number) => {
        const freno = Math.exp(-1.8 * dt);
        for (const e of estrellas) {
            let cerca = 0;
            if (raton) {
                const rx = raton.x - e.x, ry = raton.y - enPantalla(e);
                const d = Math.hypot(rx, ry);
                if (d < RADIO_RATON && d > 1) {
                    cerca = 1 - d / RADIO_RATON;
                    e.vx += (rx / d) * cerca * ATRACCION * dt;
                    e.vy += (ry / d) * cerca * ATRACCION * dt;
                }
            }
            e.brillo += (cerca - e.brillo) * Math.min(1, dt * 6);
            e.vx *= freno;
            e.vy *= freno;
            e.x = vuelta(e.x + (e.dx + e.vx) * dt, ancho);
            e.y = vuelta(e.y + (e.dy + e.vy) * dt, alto);
            e.fase += e.ritmo * dt;
        }

        if (fugaz) {
            fugaz.vida -= dt;
            fugaz.x += 620 * dt;
            fugaz.y += 260 * dt;
            if (fugaz.vida <= 0) fugaz = null;
        } else if ((espera -= dt) <= 0) {
            fugaz = { x: azar(-0.1, 0.6) * ancho, y: azar(0, 0.4) * alto, vida: 1 };
            espera = azar(PAUSA_FUGAZ * 0.6, PAUSA_FUGAZ * 1.6);
        }
    };

    const pintar = () => {
        ctx.clearRect(0, 0, ancho, alto);

        if (raton) {
            const { x, y } = raton;
            const vecinas = estrellas
                .map((e) => ({ x: e.x, y: enPantalla(e) }))
                .filter((e) => Math.hypot(e.x - x, e.y - y) < RADIO_RATON);
            ctx.strokeStyle = linea;
            ctx.lineWidth = 1;
            vecinas.forEach((a, i) => {
                for (const b of [raton!, ...vecinas.slice(i + 1)]) {
                    const largo = Math.hypot(a.x - b.x, a.y - b.y);
                    const max = b === raton ? RADIO_RATON : UNION;
                    if (largo >= max) continue;
                    ctx.globalAlpha = (1 - largo / max) * 0.6;
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.stroke();
                }
            });
        }

        for (const e of estrellas) {
            const pulso = 0.65 + Math.sin(e.fase) * 0.35;
            const lado = e.radio * (e.destello ? 9 : 7) * (1 + e.brillo * 0.6);
            ctx.globalAlpha = Math.min(1, opacidad * pulso + e.brillo * 0.5);
            ctx.drawImage((e.destello ? destellos : puntos)[e.color]!, e.x - lado / 2, enPantalla(e) - lado / 2, lado, lado);
        }

        if (fugaz) {
            const cola = ctx.createLinearGradient(fugaz.x, fugaz.y, fugaz.x - 130, fugaz.y - 54);
            cola.addColorStop(0, linea);
            cola.addColorStop(1, `${linea}00`);
            ctx.globalAlpha = Math.sin(fugaz.vida * Math.PI);
            ctx.strokeStyle = cola;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(fugaz.x, fugaz.y);
            ctx.lineTo(fugaz.x - 130, fugaz.y - 54);
            ctx.stroke();
        }
        ctx.globalAlpha = 1;
    };

    const ajustar = () => {
        const w = canvas.clientWidth, h = canvas.clientHeight;
        if (!w || !h) return;
        // Se recolocan en proporción: la barra del navegador móvil cambia el alto al hacer scroll
        for (const e of estrellas) {
            e.x *= w / ancho;
            e.y *= h / alto;
        }
        ancho = w;
        alto = h;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const total = Math.round(Math.min(MAX_ESTRELLAS, Math.max(MIN_ESTRELLAS, (w * h) / AREA_POR_ESTRELLA)));
        while (estrellas.length < total) estrellas.push(crear());
        estrellas.length = total;
        pintar();
    };

    const bucle = (ahora: number) => {
        // Con tope: al volver de otra pestaña no pegan un salto
        const dt = Math.min((ahora - antes) / 1000, 0.05);
        antes = ahora;
        mover(dt);
        pintar();
        marco = requestAnimationFrame(bucle);
    };

    const arrancar = () => {
        cancelAnimationFrame(marco);
        raton = null;
        fugaz = null;
        if (quieto.matches) {
            pintar();
            return;
        }
        antes = performance.now();
        marco = requestAnimationFrame(bucle);
    };

    const seguir = (ev: PointerEvent) => {
        if (!quieto.matches) raton = { x: ev.clientX, y: ev.clientY };
    };
    const soltar = () => { raton = null; };
    const levantar = (ev: PointerEvent) => { if (ev.pointerType !== 'mouse') soltar(); };


    const estallar = (ev: PointerEvent) => {
        if (quieto.matches) return;
        seguir(ev);
        for (const e of estrellas) {
            const rx = e.x - ev.clientX, ry = enPantalla(e) - ev.clientY;
            const d = Math.hypot(rx, ry) || 1;
            const fuerza = Math.max(0, 1 - d / (RADIO_RATON * 1.6)) * EMPUJE_CLIC;
            e.vx += (rx / d) * fuerza;
            e.vy += (ry / d) * fuerza;
        }
    };

    leerColores();
    ajustar();
    arrancar();

    const observador = new ResizeObserver(ajustar);
    observador.observe(canvas);
    const eventos = new AbortController();
    const opciones = { passive: true, signal: eventos.signal };
    window.addEventListener('pointermove', seguir, opciones);
    window.addEventListener('pointerdown', estallar, opciones);
    window.addEventListener('pointerup', levantar, opciones);
    window.addEventListener('pointercancel', soltar, opciones);
    document.documentElement.addEventListener('pointerleave', soltar, opciones);
    quieto.addEventListener('change', arrancar, opciones);

    const dejarDeMirar = watch(isDark, () => {
        leerColores();
        pintar();
    }, { flush: 'post' });

    limpiar = () => {
        cancelAnimationFrame(marco);
        observador.disconnect();
        eventos.abort();
        dejarDeMirar();
    };
});

onBeforeUnmount(() => limpiar());
</script>

<style scoped>

.cielo {
    --estrella-1: #c98a3c;
    --estrella-2: #be945b;
    --estrella-3: #e0a24a;
    --constelacion: #a8743a;
    --opacidad: 0.6;

    position: fixed;
    inset: 0;
    z-index: -1;
    width: 100%;
    height: 100%;
    pointer-events: none;
    background:
        radial-gradient(60% 50% at 15% 10%, rgb(253 204 136 / 0.45), transparent),
        radial-gradient(55% 50% at 90% 85%, rgb(222 170 120 / 0.3), transparent);
}


:root.dark .cielo {
    --estrella-1: #ffffff;
    --estrella-2: #fdcc88;
    --estrella-3: #7dd3fc;
    --constelacion: #c3cfe0;
    --opacidad: 0.85;

    background:
        radial-gradient(60% 50% at 15% 10%, rgb(93 112 184 / 0.45), transparent),
        radial-gradient(60% 55% at 90% 85%, rgb(94 60 170 / 0.35), transparent),
        linear-gradient(#000d3d, #001b6b);
}
</style>
