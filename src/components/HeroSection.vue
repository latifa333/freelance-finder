<template>
  <section ref="heroSection" class="relative w-full min-h-[90vh] flex items-center justify-center bg-[#030303] overflow-hidden m-0 p-0 border-none">
    
    <div class="absolute inset-0 z-0 pointer-events-none">
      <div ref="blob1" class="absolute top-[-10%] left-[-10%] w-[70%] h-[70%] bg-emerald-600/20 blur-[130px] rounded-full"></div>
      <div ref="blob2" class="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-lime-500/15 blur-[130px] rounded-full"></div>
    </div>

    <svg class="absolute inset-0 w-full h-full opacity-[0.15] pointer-events-none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="innerGrid" width="60" height="60" patternUnits="userSpaceOnUse">
          <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" stroke-width="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#innerGrid)" />
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="3" stitchTiles="stitch" />
      </filter>
      <rect width="100%" height="100%" filter="url(#grain)" opacity="0.4" />
    </svg>

    <div class="relative z-10 w-full max-w-7xl mx-auto px-6 py-24 flex flex-col items-center text-center">
      <div class="hero-el inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-2xl mb-12">
        <span class="flex h-2 w-2 relative">
          <span class="absolute inline-flex h-full w-full rounded-full bg-lime-400 opacity-75"></span>
          <span class="relative inline-flex rounded-full h-2 w-2 bg-lime-500"></span>
        </span>
        <span class="text-[10px] font-black uppercase tracking-[0.5em] text-lime-400/90">{{ jobCount }} Jobs Available</span>
      </div>

      <h1 class="hero-el text-7xl md:text-[10rem] font-black tracking-tighter text-white mb-8 leading-[0.8] selection:bg-lime-500 selection:text-black">
        FIND YOUR<br />
        <span class="bg-clip-text text-transparent bg-gradient-to-b from-white via-white/80 to-white/10">
          DREAM JOB.
        </span>
      </h1>

      <p class="hero-el text-lg md:text-xl text-white/30 mb-20 max-w-2xl font-light tracking-[0.15em] leading-relaxed uppercase">
        Discover thousands of opportunities at top companies. <br/> 
        Your next career move starts here.
      </p>

      <div class="flex flex-col md:flex-row gap-16 md:gap-32 mb-20">
        <div class="hero-el group cursor-none">
          <p class="text-6xl font-bold text-white transition-all duration-500 group-hover:text-lime-400">{{ jobCount }}+</p>
          <div class="h-[1px] w-full bg-white/10 mt-3 relative overflow-hidden">
            <div class="absolute inset-0 bg-lime-500 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-700"></div>
          </div>
          <p class="text-[9px] uppercase tracking-[0.4em] text-white/20 mt-4 font-black">Live Jobs</p>
        </div>
        <div class="hero-el group cursor-none">
          <p class="text-6xl font-bold text-white transition-all duration-500 group-hover:text-white">500+</p>
          <div class="h-[1px] w-full bg-white/10 mt-3 relative overflow-hidden">
            <div class="absolute inset-0 bg-white translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-700"></div>
          </div>
          <p class="text-[9px] uppercase tracking-[0.4em] text-white/20 mt-4 font-black">Companies</p>
        </div>
        <div class="hero-el group cursor-none">
          <p class="text-6xl font-bold text-white transition-all duration-500 group-hover:text-emerald-400">24/7</p>
          <div class="h-[1px] w-full bg-white/10 mt-3 relative overflow-hidden">
            <div class="absolute inset-0 bg-emerald-500 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-700"></div>
          </div>
          <p class="text-[9px] uppercase tracking-[0.4em] text-white/20 mt-4 font-black">Applications</p>
        </div>
      </div>

      <button 
        ref="mainButton"
        @click="$emit('explore')"
        @mouseenter="buttonHover(true)"
        @mouseleave="buttonHover(false)"
        class="hero-el relative px-20 py-8 bg-white text-black font-black text-xs uppercase tracking-[0.6em] active:scale-95 overflow-hidden whitespace-nowrap"
      >
        <span ref="buttonText" class="relative z-10">Browse Jobs Now</span>
        <div ref="scanner" class="absolute top-0 left-[-100%] w-1/2 h-full bg-gradient-to-r from-transparent via-lime-400/40 to-transparent skew-x-12 pointer-events-none"></div>
        <div ref="btnGlow" class="absolute inset-0 bg-lime-400 opacity-0 pointer-events-none"></div>
      </button>
    </div>

    <div class="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-[#030303] to-transparent"></div>
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import gsap from 'gsap';

defineProps({ jobCount: Number });
defineEmits(['explore']);

const blob1 = ref(null);
const blob2 = ref(null);
const mainButton = ref(null);
const btnGlow = ref(null);
const buttonText = ref(null);
const scanner = ref(null);

const originalText = "Browse Jobs Now";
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
    gsap.to(mainButton.value, { scale: 1.05, letterSpacing: "0.8em", duration: 0.4, ease: "power2.out" });
    gsap.to(btnGlow.value, { opacity: 1, duration: 0.3 });
    gsap.fromTo(scanner.value, { left: '-100%' }, { left: '150%', duration: 0.8, ease: "power1.inOut" });
  } else {
    gsap.to(mainButton.value, { scale: 1, letterSpacing: "0.6em", duration: 0.6, ease: "elastic.out(1, 0.3)" });
    gsap.to(btnGlow.value, { opacity: 0, duration: 0.3 });
  }
};

onMounted(() => {
  const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

  tl.from(".hero-el", {
    y: 80,
    opacity: 0,
    duration: 1.2,
    stagger: 0.1,
    onComplete: scrambleText
  });

  tl.from(mainButton.value, {
    width: 0,
    paddingLeft: 0,
    paddingRight: 0,
    duration: 1,
    ease: "expo.inOut"
  }, "-=0.5");

  gsap.to(mainButton.value, {
    boxShadow: "0 0 40px rgba(163, 230, 53, 0.2)",
    repeat: -1,
    yoyo: true,
    duration: 1.5
  });

  gsap.to(blob1.value, { x: '15%', y: '5%', duration: 8, repeat: -1, yoyo: true, ease: "sine.inOut" });
  gsap.to(blob2.value, { x: '-10%', y: '-10%', duration: 10, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 0.5 });
});
</script>