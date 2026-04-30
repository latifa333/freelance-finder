<template>
  <div v-if="jobs.length === 0 && !loading" ref="emptyState" class="relative flex flex-col items-center justify-center py-32 border border-dashed border-gray-200 bg-gray-50 rounded-2xl">
    <div class="relative mb-6">
      <svg class="w-12 h-12 text-gray-300" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M21 21L16.65 16.65M19 11C19 15.4183 15.4183 19 11 19C6.58172 19 3 15.4183 3 11C3 6.58172 6.58172 3 11 3C15.4183 3 19 6.58172 19 11Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <div class="absolute inset-0 bg-lime-500/20 blur-2xl rounded-full animate-pulse"></div>
    </div>
    <h3 class="text-xs font-black text-gray-900 uppercase tracking-[0.5em] mb-2">Null Set Returned</h3>
    <p class="text-[10px] text-gray-400 uppercase tracking-[0.2em]">Adjust filters to re-scan network protocols</p>
  </div>
  
  <div v-else class="grid grid-cols-1 gap-6">
    <div v-for="(job, index) in jobs" :key="job.id" class="job-wrapper">
      <JobCard 
        :job="job"
        :is-saved="isSaved(job.id)"
        @save="$emit('save', job)"
        @apply="$emit('apply', job)"
      />
    </div>
  </div>
</template>

<script setup>
import { onMounted, watch } from 'vue';
import gsap from 'gsap';
import JobCard from './JobCard.vue';

const props = defineProps({ jobs: Array, loading: Boolean, isSaved: Function });
defineEmits(['save', 'apply']);

const animateList = () => {
  gsap.fromTo(".job-wrapper", 
    { 
      opacity: 0, 
      y: 30 
    }, 
    { 
      opacity: 1, 
      y: 0, 
      duration: 0.6, 
      stagger: 0.08, 
      ease: "power3.out",
      overwrite: true
    }
  );
};

onMounted(() => {
  if (props.jobs.length > 0) {
    animateList();
  }
});

watch(() => props.jobs, (newJobs) => {
  if (newJobs.length > 0) {
    setTimeout(animateList, 50);
  }
}, { deep: true });
</script>