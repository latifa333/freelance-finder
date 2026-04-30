<template>
  <div ref="sectionRef" class="relative bg-[#030303] py-32 overflow-hidden border-t border-white/5">
    <div class="absolute inset-0 z-0 pointer-events-none">
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-lime-500/10 blur-[140px] rounded-full"></div>
    </div>

    <svg class="absolute inset-0 w-full h-full opacity-[0.1] pointer-events-none" xmlns="[http://www.w3.org/2000/svg](http://www.w3.org/2000/svg)">
      <defs>
        <pattern id="gridPattern" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" stroke-width="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#gridPattern)" />
    </svg>

    <div class="max-w-7xl mx-auto px-6 relative z-10">
      <div class="max-w-3xl mx-auto text-center">
        <div class="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-md mb-10">
          <span class="flex h-2 w-2 relative">
            <span class="absolute inline-flex h-full w-full rounded-full bg-lime-400 opacity-75 animate-ping"></span>
            <span class="relative inline-flex rounded-full h-2 w-2 bg-lime-500"></span>
          </span>
          <span class="text-[10px] font-black uppercase tracking-[0.5em] text-lime-400">Newsletter</span>
        </div>
        
        <h3 class="text-5xl md:text-8xl font-black tracking-tighter text-white mb-8 leading-[0.85] selection:bg-lime-500 selection:text-black">
          GET WEEKLY<br />
          <span class="text-transparent bg-clip-text bg-gradient-to-b from-white via-white/80 to-white/20">UPDATES.</span>
        </h3>
        
        <p class="text-white/30 text-sm md:text-base font-light tracking-[0.2em] uppercase mb-16 max-w-xl mx-auto leading-relaxed">
          The latest freelance opportunities <br/>delivered directly to your digital workspace.
        </p>
        
        <form @submit.prevent="submit" class="flex flex-col md:flex-row gap-0 max-w-2xl mx-auto border border-white/10 p-1 bg-white/[0.02] backdrop-blur-xl">
          <input 
            v-model="email"
            type="email"
            required
            placeholder="ENTER YOUR EMAIL"
            class="flex-1 px-8 py-6 bg-transparent text-white placeholder:text-white/20 font-black text-xs tracking-widest focus:outline-none"
          />
          <button 
            ref="buttonRef"
            type="submit"
            class="relative px-12 py-6 bg-white text-black font-black text-[10px] uppercase tracking-[0.6em] overflow-hidden group whitespace-nowrap active:scale-95 transition-transform"
          >
            <span class="relative z-10">Subscribe</span>
            <div class="absolute inset-0 bg-lime-400 translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-500 ease-expo"></div>
          </button>
        </form>
        
        <div class="h-8 mt-6">
          <p v-if="success" class="text-lime-400 text-[10px] font-black uppercase tracking-[0.4em] transition-all">
            — Registration Successful
          </p>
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

const email = ref('');
const success = ref(false);
const sectionRef = ref(null);
const buttonRef = ref(null);

const submit = () => {
  if (email.value) {
    success.value = true;
    gsap.fromTo(buttonRef.value, 
      { y: 0 }, 
      { y: -2, duration: 0.1, yoyo: true, repeat: 1 }
    );
    setTimeout(() => {
      success.value = false;
      email.value = '';
    }, 4000);
  }
};

onMounted(() => {
  gsap.from(sectionRef.value.querySelectorAll('.max-w-3xl > *'), {
    y: 60,
    opacity: 0,
    duration: 1.2,
    stagger: 0.15,
    ease: "power4.out",
    scrollTrigger: {
      trigger: sectionRef.value,
      start: "top center+=200",
      toggleActions: "play none none reverse"
    }
  });

  gsap.to(sectionRef.value, {
    backgroundColor: "#050505",
    duration: 2,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });
});
</script>

<style scoped>
.ease-expo {
  transition-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
}

input:-webkit-autofill,
input:-webkit-autofill:hover, 
input:-webkit-autofill:focus {
  -webkit-text-fill-color: white;
  -webkit-box-shadow: 0 0 0px 1000px #030303 inset;
  transition: background-color 5000s ease-in-out 0s;
}
</style>