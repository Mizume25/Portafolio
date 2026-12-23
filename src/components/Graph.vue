<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { useLanguage } from "@/stores/language";

const { lang } = useLanguage();

const DATA = {
  es: ["Comunicativo", "Resolutivo", "Cooperativo", "Proactivo", "Adaptable", "Creativo"],
  en: ["Communicative", "Resourceful", "Cooperative", "Proactive", "Adaptable", "Creative"],
  ca: ["Comunicatiu", "Resolutiu", "Cooperatiu", "Proactiu", "Adaptable", "Creatiu"],
};

const axes = computed(() => DATA[lang.value as keyof typeof DATA] ?? DATA.es);

const series = [
  { nombre: "skills", color: "var(--accent)", valores: [70, 60, 90, 90, 90, 60] },
];
const CX = 292, CY = 188, R = 130;

function punto(i: number, radio: number): [number, number] {
  const a = -Math.PI / 2 + (i * 2 * Math.PI) / axes.value.length;
  return [CX + radio * Math.cos(a), CY + radio * Math.sin(a)];
}

const poligono = (valores: number[]) =>
  valores.map((v, i) => punto(i, (R * v) / 100).join(",")).join(" ");

const ancla = (x: number) => (x > CX + 10 ? "start" : x < CX - 10 ? "end" : "middle");


const INICIO = { ejes: 1, serie: 2.6 };
const retraso = (segundos: number) => ({ animationDelay: `${segundos}s` });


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
  <svg ref="grafico" class="radar" :class="{ visible }" viewBox="84 34 428 334" width="100%" role="img" aria-label="Radar de habilidades" font-size="14">
   <polygon v-for="n in 5" :key="n" :points="poligono(axes.map(() => n * 20))" fill="none"
      class="trazo stroke-line" pathLength="1" :style="retraso((n - 1) * 0.25)" />

    <g v-for="(axe, i) in axes" :key="i">
      <line :x1="CX" :y1="CY" :x2="punto(i, R)[0]" :y2="punto(i, R)[1]"
        class="trazo stroke-line" pathLength="1" :style="retraso(INICIO.ejes + i * 0.2)" />
      <text :x="punto(i, R + 16)[0]" :y="punto(i, R + 16)[1]" :text-anchor="ancla(punto(i, R + 16)[0])"
        dominant-baseline="middle"
        class="aparece fill-on-primary" :style="retraso(INICIO.ejes + 0.5 + i * 0.2)">{{ axe }}</text>
    </g>

    <g v-for="s in series" :key="s.nombre">
      <polygon :points="poligono(s.valores)" :fill="s.color" fill-opacity="0.3" :stroke="s.color" stroke-width="2"
        class="area" pathLength="1" :style="{ '--inicio': `${INICIO.serie}s` }" />
      <circle v-for="(v, i) in s.valores" :key="i" :cx="punto(i, (R * v) / 100)[0]" :cy="punto(i, (R * v) / 100)[1]"
        r="4.5" :fill="s.color"
        class="vertice" :style="retraso(INICIO.serie + i * 0.4)">
        <title>{{ s.nombre }}, {{ axes[i] }}: {{ v }}</title>
      </circle>
    </g>

   
  </svg>
</template>

<style scoped src="@/assets/radar.css"></style>
