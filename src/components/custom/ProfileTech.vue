<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { useLanguage } from "@/stores/language";

const { lang } = useLanguage();

// Los 5 primeros de cada lista son backend; los 5 últimos, frontend
const DATA = {
  es: {
    ejes: ["Diseño de APIs", "Modelado de datos", "Seguridad", "Pruebas", "Despliegue",
      "Animación", "Accesibilidad", "Diseño adaptable", "Maquetación", "Diseño de interfaces"],
    capas: ["Por mi cuenta", "En el trabajo"],
  },
  en: {
    ejes: ["API design", "Data modelling", "Security", "Testing", "Deployment",
      "Animation", "Accessibility", "Responsive design", "Page layout", "Interface design"],
    capas: ["Self-driven", "On the job"],
  },
  ca: {
    ejes: ["Disseny d'APIs", "Modelatge de dades", "Seguretat", "Proves", "Desplegament",
      "Animació", "Accessibilitat", "Disseny adaptable", "Maquetació", "Disseny d'interfícies"],
    capas: ["Pel meu compte", "Al treball"],
  },
};

const textos = computed(() => DATA[lang.value as keyof typeof DATA] ?? DATA.es);
const axes = computed(() => textos.value.ejes);

const INICIO = { ejes: 1, series: [2.6, 4.4] } as const;
const retraso = (segundos: number) => ({ animationDelay: `${segundos}s` });

const series = computed(() => [
  { nombre: textos.value.capas[0], color: "#1e90ff", inicio: INICIO.series[0],
    valores: [50, 60, 50, 80, 95, 60, 45, 65, 60, 45] },
  { nombre: textos.value.capas[1], color: "#ea580c", inicio: INICIO.series[1],
    valores: [90, 80, 70, 40, 85, 10, 90, 80, 80, 40] },
]);

const CX = 292, CY = 200, R = 130;

// Medio paso de giro para separar backend y frontend
function punto(i: number, radio: number): [number, number] {
  const a = -Math.PI / 2 + ((i + 0.5) * 2 * Math.PI) / axes.value.length;
  return [CX + radio * Math.cos(a), CY + radio * Math.sin(a)];
}

const poligono = (valores: number[]) =>
  valores.map((v, i) => punto(i, (R * v) / 100).join(",")).join(" ");

const ancla = (x: number) => (x > CX + 10 ? "start" : x < CX - 10 ? "end" : "middle");

const grafico = ref<SVGSVGElement | null>(null);
const visible = ref(false);
let observer: IntersectionObserver | undefined;

onMounted(() => {
  observer = new IntersectionObserver(([entry]) => {
    if (!entry?.isIntersecting) return;
    visible.value = true;
    observer?.disconnect();
  }, { threshold: 0.3 });
  if (grafico.value) observer.observe(grafico.value);
});

onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
  <svg ref="grafico" class="radar" :class="{ visible }" viewBox="0 0 584 400" width="100%" role="img"
    aria-label="Radar de habilidades técnicas" font-size="14">
    <polygon v-for="n in 5" :key="n" :points="poligono(axes.map(() => n * 20))" fill="none"
      class="trazo stroke-line" pathLength="1" :style="retraso((n - 1) * 0.25)" />

    <g v-for="(axe, i) in axes" :key="i">
      <line :x1="CX" :y1="CY" :x2="punto(i, R)[0]" :y2="punto(i, R)[1]"
        class="trazo stroke-line" pathLength="1" :style="retraso(INICIO.ejes + i * 0.12)" />
      <text :x="punto(i, R + 16)[0]" :y="punto(i, R + 16)[1]" :text-anchor="ancla(punto(i, R + 16)[0])"
        dominant-baseline="middle" class="aparece fill-on-primary"
        :style="retraso(INICIO.ejes + 0.5 + i * 0.12)">{{ axe }}</text>
    </g>

    <g class="aparece" :style="retraso(INICIO.ejes)">
      <line :x1="CX" y1="20" :x2="CX" :y2="CY + R + 20" class="stroke-line" stroke-dasharray="5 5" />
      <text :x="CX + 140" y="24" text-anchor="middle" font-weight="700" class="fill-on-primary">BACKEND</text>
      <text :x="CX - 140" y="24" text-anchor="middle" font-weight="700" class="fill-on-primary">FRONTEND</text>
    </g>

    <g v-for="(s, n) in series" :key="n">
      <polygon :points="poligono(s.valores)" :fill="s.color" fill-opacity="0.25" :stroke="s.color"
        stroke-width="2" class="area" pathLength="1" :style="{ '--inicio': `${s.inicio}s` }" />
      <circle v-for="(v, i) in s.valores" :key="i" :cx="punto(i, (R * v) / 100)[0]"
        :cy="punto(i, (R * v) / 100)[1]" r="4" :fill="s.color" class="vertice"
        :style="retraso(s.inicio + i * 0.24)">
        <title>{{ s.nombre }}, {{ axes[i] }}</title>
      </circle>

      <g class="aparece" :style="retraso(s.inicio)">
        <rect :x="150 + n * 160" y="372" width="14" height="14" rx="3" :fill="s.color" />
        <text :x="170 + n * 160" y="384" class="fill-on-primary">{{ s.nombre }}</text>
      </g>
    </g>
  </svg>
</template>

<style scoped>
.trazo {
  stroke-dasharray: 1;
  animation: dibujar 1s ease-in-out both;
}

.aparece {
  animation: aparecer 0.8s ease-out both;
}

/* Primero se dibuja el contorno y después se rellena */
.area {
  stroke-dasharray: 1;
  animation:
    dibujar 2.4s linear var(--inicio) both,
    rellenar 1.4s ease-out calc(var(--inicio) + 2.2s) both;
}

.vertice {
  transform-box: fill-box;
  transform-origin: center;
  animation: brotar 0.6s ease-out both;
}

.radar:not(.visible) * {
  animation-play-state: paused;
}

@keyframes dibujar {
  from { stroke-dashoffset: 1; }
  to { stroke-dashoffset: 0; }
}

@keyframes aparecer {
  from { opacity: 0; }
}

@keyframes rellenar {
  from { fill-opacity: 0; }
}

@keyframes brotar {
  from { opacity: 0; transform: scale(0); }
}

@media (prefers-reduced-motion: reduce) {
  .radar * {
    animation: none !important;
  }
}
</style>