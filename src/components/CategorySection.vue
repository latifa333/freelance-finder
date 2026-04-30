<template>
  <div ref="sectionRef" class="relative bg-white py-24 overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div class="text-center mb-12">
        <span class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-900/5 border border-gray-200 text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 mb-4">
          <span class="w-1.5 h-1.5 bg-lime-500 rounded-full"></span>
          Browse by Category
        </span>
        <h2 class="text-4xl md:text-6xl font-black tracking-tighter text-gray-900">
          Choose Your<span class="text-lime-500 ml-2">Path</span>
        </h2>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <div 
          v-for="(cat, idx) in categories" 
          :key="cat.name"
          ref="itemsRef"
          class="group cursor-pointer"
          @click="$emit('select', cat.value)"
        >
          <div class="relative p-8 bg-white border-2 border-gray-200 hover:border-lime-500 transition-all duration-500 overflow-hidden flex flex-col items-center text-center">
            <div class="absolute inset-0 bg-lime-500 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-expo"></div>
            
            <div class="relative z-10 mb-4 w-14 h-14">
              <svg class="w-full h-full text-gray-800 group-hover:text-white transition-colors duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <g v-if="cat.icon === 'frontend'">
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <path d="M8 21h8" />
                  <path d="M12 17v4" />
                  <path d="m10 8-2 2 2 2" />
                  <path d="m14 8 2 2-2 2" />
                </g>
                <g v-if="cat.icon === 'backend'">
                  <ellipse cx="12" cy="5" rx="9" ry="3" />
                  <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
                  <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
                </g>
                <g v-if="cat.icon === 'fullstack'">
                  <path d="m18 16 4-4-4-4" />
                  <path d="m6 8-4 4 4 4" />
                  <path d="m14.5 4-5 16" />
                </g>
                <g v-if="cat.icon === 'mobile'">
                  <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                  <path d="M12 18h.01" />
                </g>
                <g v-if="cat.icon === 'design'">
                  <path d="M12 19l7-7 3 3-7 7-3-3z" />
                  <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
                  <path d="m2 2 5 5" />
                  <path d="m9.5 9.5 5 5" />
                </g>
              </svg>
            </div>

            <h3 class="relative z-10 text-sm font-black uppercase tracking-tight text-gray-900 group-hover:text-white transition-colors duration-300">
              {{ cat.name }}
            </h3>
            <p class="relative z-10 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 group-hover:text-white/70 transition-colors duration-300 mt-2">
              {{ cat.count }}+ jobs
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const emit = defineEmits(['select']);

const categories = ref([
  { name: 'Software Dev', icon: 'frontend', value: 'Software Development', count: 124 },
  { name: 'Design', icon: 'design', value: 'Design', count: 89 },
  { name: 'Marketing', icon: 'fullstack', value: 'Marketing', count: 67 },
  { name: 'Sales', icon: 'mobile', value: 'Sales', count: 45 },
  { name: 'Customer Support', icon: 'backend', value: 'Customer Service', count: 78 },
]);

const sectionRef = ref(null);
const itemsRef = ref([]);

onMounted(() => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: sectionRef.value,
      start: "top center+=100",
      toggleActions: "play none none reverse"
    }
  });

  tl.from(sectionRef.value, {
    opacity: 0,
    y: 50,
    duration: 0.8,
    ease: "power3.out"
  });

  tl.from(itemsRef.value, {
    opacity: 0,
    y: 30,
    stagger: 0.08,
    duration: 0.6,
    ease: "back.out(0.7)"
  }, "-=0.4");
});
</script>

<style scoped>
.ease-expo {
  transition-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
}
</style>