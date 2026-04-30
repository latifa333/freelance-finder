<template>
  <nav ref="navbar" class="fixed top-0 left-0 w-full z-50 bg-[#030303] border-b border-white/5 backdrop-blur-2xl">
    <div class="max-w-7xl mx-auto px-8 py-6">
      <div class="flex items-center justify-between">
        
        <div 
          ref="logo"
          class="nav-el flex items-center gap-4 cursor-pointer group" 
          @click="$emit('home')"
        >
          <div class="relative flex h-10 w-10 items-center justify-center">
            <svg class="absolute inset-0 w-full h-full text-lime-500 transition-transform duration-700 group-hover:rotate-180" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L15 8L22 9L17 14L18.5 21L12 17.5L5.5 21L7 14L2 9L9 8 L12 2Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M21 7V17C21 18.1046 20.1046 19 19 19H5C3.89543 19 3 18.1046 3 17V7C3 5.89543 3.89543 5 5 5H19C20.1046 5 21 5.89543 21 7Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M16 5V3C16 2.44772 15.5523 2 15 2H9C8.44772 2 8 2.44772 8 3V5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M12 12V12.01" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="flex flex-col">
            <span class="text-lg font-black text-white tracking-tighter uppercase leading-none">
              Freelance<span class="text-lime-500">Gigs</span>
            </span>
            <span class="text-[8px] font-black tracking-[0.4em] text-white/30 uppercase mt-1">Terminal v2.04</span>
          </div>
        </div>
        
        <div class="nav-el flex items-center gap-8">
          <div class="hidden md:flex items-center gap-8 mr-8 border-r border-white/10 pr-8">
            <a href="#" class="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] hover:text-lime-400 transition-colors">Network</a>
            <a href="#" class="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] hover:text-lime-400 transition-colors">Nodes</a>
          </div>

          <button 
            @click="$emit('show-saved')"
            class="group relative flex items-center gap-3 px-6 py-3 bg-white/[0.02] border border-white/10 rounded-sm overflow-hidden"
          >
            <div class="absolute inset-0 bg-lime-500 translate-y-[101%] transition-transform duration-500 ease-expo group-hover:translate-y-0"></div>
            
            <svg class="relative z-10 w-4 h-4 text-lime-500 group-hover:text-black transition-colors duration-500" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M19 21L12 16L5 21V5C5 4.46957 5.21071 3.96086 5.58579 3.58579C5.96086 3.21071 6.46957 3 7 3H17C17.5304 3 18.0391 3.21071 18.4142 3.58579C18.7893 3.96086 19 4.46957 19 5V21Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            
            <span class="relative z-10 text-[10px] font-black uppercase tracking-[0.3em] text-white group-hover:text-black transition-colors duration-500">
              Saved Archives
            </span>

            <div 
              v-if="savedCount > 0" 
              ref="badge"
              class="relative z-10 flex h-5 min-w-[20px] px-1.5 items-center justify-center bg-lime-500 text-black text-[10px] font-bold rounded-full group-hover:bg-black group-hover:text-white transition-colors duration-500"
            >
              {{ savedCount }}
            </div>
          </button>
        </div>

      </div>
    </div>
  </nav>
</template>

<script setup>
import { onMounted, ref, watch } from 'vue';
import gsap from 'gsap';

const props = defineProps({ savedCount: Number });
defineEmits(['home', 'show-saved']);

const badge = ref(null);

onMounted(() => {
  gsap.from(".nav-el", {
    opacity: 0,
    y: -15,
    duration: 1,
    stagger: 0.15,
    ease: "power4.out",
    delay: 0.2
  });
});

watch(() => props.savedCount, (newCount, oldCount) => {
  if (newCount > oldCount && badge.value) {
    gsap.fromTo(badge.value, 
      { scale: 0, rotation: -45 }, 
      { scale: 1, rotation: 0, duration: 0.6, ease: "back.out(2)" }
    );
  }
});
</script>

<style scoped>
.ease-expo {
  transition-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
}
</style>