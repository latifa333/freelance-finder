<template>
  <Teleport to="body">
    <div v-if="isOpen" class="fixed inset-0 z-50 bg-[#030303]/80 backdrop-blur-sm flex items-center justify-center p-4" @click="handleClose">
      <div class="bg-[#030303] border border-white/10 rounded-none max-w-3xl w-full max-h-[90vh] flex flex-col" @click.stop>
        <div class="sticky top-0 bg-[#030303] border-b border-white/10 p-6 flex items-center justify-between">
          <div>
            <h3 class="text-xl font-black text-white tracking-tighter">Saved Archives</h3>
            <p class="text-white/40 text-[10px] font-black uppercase tracking-[0.3em] mt-1">{{ savedJobs.length }} jobs archived</p>
          </div>
          <button @click="handleClose" class="text-white/40 hover:text-white text-2xl">&times;</button>
        </div>
        
        <div class="flex-1 overflow-y-auto p-6">
          <div v-if="savedJobs.length === 0" class="text-center py-16">
            <div class="relative mb-6 inline-block">
              <svg class="w-16 h-16 text-white/10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 21L12 16L5 21V5C5 4.46957 5.21071 3.96086 5.58579 3.58579C5.96086 3.21071 6.46957 3 7 3H17C17.5304 3 18.0391 3.21071 18.4142 3.58579C18.7893 3.96086 19 4.46957 19 5V21Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <div class="absolute inset-0 bg-lime-500/20 blur-2xl rounded-full"></div>
            </div>
            <p class="text-white/30 text-[11px] font-black uppercase tracking-[0.3em]">No saved jobs</p>
            <p class="text-white/20 text-[9px] font-black uppercase tracking-[0.3em] mt-2">Click the heart icon to archive opportunities</p>
          </div>
          
          <div v-else class="space-y-3">
            <div v-for="job in savedJobs" :key="job.id" class="flex gap-4 p-4 border border-white/5 hover:border-lime-500/30 transition-all duration-300">
              <img :src="job.logo" class="w-12 h-12 rounded-none object-cover border border-white/10" />
              <div class="flex-1">
                <h4 class="font-black text-white tracking-tighter">{{ job.title }}</h4>
                <p class="text-white/40 text-[10px] font-black uppercase tracking-[0.3em] mt-1">{{ job.company_name }}</p>
                <div class="flex gap-2 mt-3">
                  <span class="px-3 py-1 bg-white/[0.02] border border-white/10 text-white/60 text-[9px] font-black uppercase tracking-[0.2em]">{{ job.job_type?.replace('_', ' ') || 'Full-time' }}</span>
                </div>
              </div>
              <div class="flex gap-2 items-start">
                <button @click="$emit('apply', job)" class="relative px-5 py-2 bg-white text-black font-black text-[9px] uppercase tracking-[0.4em] hover:bg-lime-500 hover:text-black transition-all duration-300">Apply</button>
                <button @click="$emit('remove', job.id)" class="relative px-5 py-2 border-2 border-white/20 text-white/60 font-black text-[9px] uppercase tracking-[0.4em] hover:border-red-500 hover:text-red-500 transition-all duration-300">Remove</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
defineProps({ isOpen: Boolean, savedJobs: Array });
const emit = defineEmits(['close', 'apply', 'remove']);

const handleClose = () => {
  emit('close');
};
</script>