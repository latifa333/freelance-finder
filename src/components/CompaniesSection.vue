<template>
  <div ref="sectionRef" class="relative bg-white py-24 overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div class="text-center mb-12">
        <span class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-900/5 border border-gray-200 text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 mb-4">
          <span class="w-1.5 h-1.5 bg-lime-500 rounded-full"></span>
          Trusted By
        </span>
        <h2 class="text-4xl md:text-6xl font-black tracking-tighter text-gray-900">
          Popular<span class="text-lime-500 ml-2">Companies</span>
        </h2>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div 
          v-for="(company, idx) in companies" 
          :key="company.name"
          ref="itemsRef"
          class="group cursor-pointer"
          @click="$emit('select', company.name)"
        >
          <div class="relative p-10 bg-white border-2 border-gray-100 hover:border-lime-500 transition-all duration-500 text-center overflow-hidden flex flex-col items-center justify-center">
            <div class="absolute inset-0 bg-lime-500 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
            
            <div class="relative z-10 w-24 h-12 flex items-center justify-center">
              <img 
                :src="company.logo" 
                :alt="company.name"
                class="max-w-full max-h-full object-contain transition-all duration-300"
              />
            </div>

            <p class="relative z-10 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 group-hover:text-white/70 transition-colors duration-300 mt-1">
              {{ company.jobCount }} open roles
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

const companies = ref([
  { 
    name: 'Google', 
    jobCount: 234, 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg'
  },
  { 
    name: 'Microsoft', 
    jobCount: 189, 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg'
  },
  { 
    name: 'Apple', 
    jobCount: 156, 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg'
  },
  { 
    name: 'Amazon', 
    jobCount: 312, 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg'
  },
  { 
    name: 'Meta', 
    jobCount: 98, 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg'
  },
  { 
    name: 'Netflix', 
    jobCount: 67, 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg'
  },
  { 
    name: 'Tesla', 
    jobCount: 145, 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/b/bd/Tesla_Motors.svg'
  },
  { 
    name: 'Twitter', 
    jobCount: 53, 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/6/6f/Logo_of_Twitter.svg'
  }
]);

const sectionRef = ref(null);
const itemsRef = ref([]);

onMounted(() => {
  gsap.fromTo(sectionRef.value,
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
        trigger: sectionRef.value,
        start: "top center+=100",
        toggleActions: "play none none reverse"
      }
    }
  );

  gsap.from(itemsRef.value, {
    opacity: 0,
    scale: 0.8,
    stagger: 0.1,
    duration: 0.6,
    ease: "elastic.out(1, 0.5)",
    scrollTrigger: {
      trigger: sectionRef.value,
      start: "top center+=100",
      toggleActions: "play none none reverse"
    }
  });
});
</script>

<style scoped>
.ease-out {
  transition-timing-function: cubic-bezier(0, 0, 0.2, 1);
}
</style>