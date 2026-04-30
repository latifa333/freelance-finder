<template>
  <div 
    ref="card"
    class="opacity-0 translate-y-10 group relative bg-white rounded-2xl p-8 shadow-lg border border-gray-200 hover:shadow-2xl hover:border-lime-500 transition-all duration-500 overflow-hidden"
  >
    <div class="absolute inset-0 bg-gradient-to-br from-lime-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

    <div class="relative z-10 flex items-start gap-6">
      <div class="relative shrink-0">
        <div class="absolute -inset-1 bg-lime-500/20 blur-sm opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <img 
          :src="job.logo" 
          :alt="job.company_name"
          class="relative w-16 h-16 rounded-xl object-cover border border-gray-200 group-hover:border-lime-500 transition-all duration-500"
        />
      </div>

      <div class="flex-1">
        <div class="flex items-start justify-between">
          <div>
            <h3 class="text-2xl font-bold text-gray-900 tracking-tight group-hover:text-lime-600 transition-colors">
              {{ job.title }}
            </h3>
            <div class="flex items-center gap-2 mt-2">
              <span class="text-xs font-semibold text-gray-600">{{ job.company_name }}</span>
              <span class="w-1 h-1 bg-gray-300 rounded-full"></span>
              <span class="text-xs font-semibold text-lime-600">{{ job.candidate_required_location }}</span>
            </div>
          </div>
          
          <button 
            @click="$emit('save', job)"
            class="relative p-2 group/save hover:bg-gray-50 rounded-lg transition-colors"
          >
            <svg 
              class="w-6 h-6 transition-all duration-300" 
              :class="isSaved ? 'fill-lime-500 stroke-lime-500 scale-110' : 'fill-none stroke-gray-400 group-hover/save:stroke-gray-700'" 
              viewBox="0 0 24 24" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M19 21L12 16L5 21V5C5 4.46957 5.21071 3.96086 5.58579 3.58579C5.96086 3.21071 6.46957 3 7 3H17C17.5304 3 18.0391 3.21071 18.4142 3.58579C18.7893 3.96086 19 4.46957 19 5V21Z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>
        
        <div class="flex flex-wrap gap-3 my-6">
          <span class="px-4 py-2 bg-gray-100 rounded-lg text-xs font-bold text-gray-700 uppercase tracking-tighter group-hover:bg-lime-100 group-hover:text-lime-700 transition-colors">
            {{ job.job_type?.replace('_', ' ') || 'Full-time' }}
          </span>
          <span class="px-4 py-2 bg-gray-100 rounded-lg text-xs font-bold text-gray-700 uppercase tracking-tighter">
            {{ job.salary || 'Competitive' }}
          </span>
          <span class="px-4 py-2 bg-gray-100 rounded-lg text-xs font-bold text-gray-700 uppercase tracking-tighter">
            {{ job.category }}
          </span>
        </div>
        
        <p class="text-gray-500 text-sm leading-relaxed line-clamp-2 group-hover:text-gray-700 transition-colors">
          {{ job.description }}
        </p>
        
        <div class="flex gap-4 mt-8">
          <button 
            ref="applyButton"
            @click="$emit('apply', job)"
            @mouseenter="buttonHover(true)"
            @mouseleave="buttonHover(false)"
            class="relative px-8 py-4 bg-gray-900 text-white font-black text-xs uppercase tracking-[0.6em] active:scale-95 overflow-hidden whitespace-nowrap w-[80%] border-2 border-gray-900 hover:border-lime-500 transition-all duration-300 flex items-center justify-center"
          >
            <span ref="buttonText" class="relative z-10">Apply Now</span>
            <div ref="scanner" class="absolute top-0 left-[-100%] w-1/2 h-full bg-gradient-to-r from-transparent via-lime-400/40 to-transparent skew-x-12 pointer-events-none"></div>
            <div ref="btnGlow" class="absolute inset-0 bg-lime-400 opacity-0 pointer-events-none"></div>
          </button>
          
          <a 
            :href="job.url" 
            target="_blank"
            class="relative px-8 py-4 bg-transparent text-gray-900 font-black text-xs uppercase tracking-[0.6em] border-2 border-gray-300 hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all duration-500 active:scale-95 overflow-hidden whitespace-nowrap flex-1 flex items-center justify-center"
          >
            Details
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

defineProps({ job: Object, isSaved: Boolean });
defineEmits(['save', 'apply']);

const card = ref(null);
const applyButton = ref(null);
const buttonText = ref(null);
const scanner = ref(null);
const btnGlow = ref(null);

const originalText = "Apply Now";
const chars = "X01_/";

const scrambleText = () => {
  let iteration = 0;
  const interval = setInterval(() => {
    if (!buttonText.value) return clearInterval(interval);
    
    buttonText.value.innerText = originalText
      .split("")
      .map((letter, index) => {
        if (index < iteration) return originalText[index];
        return chars[Math.floor(Math.random() * chars.length)];
      })
      .join("");

    if (iteration >= originalText.length) clearInterval(interval);
    iteration += 1 / 2;
  }, 30);
};

const buttonHover = (isEnter) => {
  if (isEnter) {
    scrambleText();
    gsap.to(applyButton.value, { scale: 1.05, letterSpacing: "0.8em", duration: 0.4, ease: "power2.out" });
    gsap.to(btnGlow.value, { opacity: 1, duration: 0.3 });
    gsap.fromTo(scanner.value, { left: '-100%' }, { left: '150%', duration: 0.8, ease: "power1.inOut" });
  } else {
    gsap.to(applyButton.value, { scale: 1, letterSpacing: "0.6em", duration: 0.6, ease: "elastic.out(1, 0.3)" });
    gsap.to(btnGlow.value, { opacity: 0, duration: 0.3 });
  }
};

onMounted(() => {
  gsap.fromTo(card.value, 
    {
      opacity: 0,
      y: 50
    },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: card.value,
        start: "top bottom-=50",
        toggleActions: "play none none reverse"
      }
    }
  );
});
</script>