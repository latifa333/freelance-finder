<template>
  <Teleport to="body">
    <div v-if="isOpen" class="fixed inset-0 z-50 bg-[#030303]/80 backdrop-blur-sm flex items-center justify-center p-4" @click="close">
      <div class="bg-[#030303] border border-white/10 rounded-none max-w-md w-full p-8" @click.stop>
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-black text-white tracking-tighter">Apply for {{ job?.title }}</h3>
          <button @click="close" class="text-white/40 hover:text-white text-2xl">&times;</button>
        </div>
        <p class="text-white/40 text-[10px] font-black uppercase tracking-[0.3em] mb-6">at {{ job?.company_name }}</p>
        
        <form @submit.prevent="submit" class="space-y-5">
          <div>
            <label class="block text-[10px] font-black uppercase tracking-[0.3em] text-white/60 mb-2">Full Name *</label>
            <input v-model="form.name" type="text" required class="w-full px-4 py-3 bg-white/[0.02] border border-white/10 rounded-none focus:outline-none focus:border-lime-500 text-white text-sm font-medium">
          </div>
          
          <div>
            <label class="block text-[10px] font-black uppercase tracking-[0.3em] text-white/60 mb-2">Email *</label>
            <input v-model="form.email" type="email" required class="w-full px-4 py-3 bg-white/[0.02] border border-white/10 rounded-none focus:outline-none focus:border-lime-500 text-white text-sm font-medium">
          </div>
          
          <div>
            <label class="block text-[10px] font-black uppercase tracking-[0.3em] text-white/60 mb-2">Portfolio/Website</label>
            <input v-model="form.portfolio" type="url" class="w-full px-4 py-3 bg-white/[0.02] border border-white/10 rounded-none focus:outline-none focus:border-lime-500 text-white text-sm font-medium">
          </div>
          
          <div>
            <label class="block text-[10px] font-black uppercase tracking-[0.3em] text-white/60 mb-2">Cover Letter</label>
            <textarea v-model="form.coverLetter" rows="4" class="w-full px-4 py-3 bg-white/[0.02] border border-white/10 rounded-none focus:outline-none focus:border-lime-500 text-white text-sm font-medium resize-none" placeholder="Why are you a good fit for this role?"></textarea>
          </div>
          
          <div class="flex gap-3 pt-4">
            <button type="button" @click="close" class="flex-1 px-6 py-3 border-2 border-white/10 text-white/60 font-black text-[10px] uppercase tracking-[0.4em] hover:bg-white hover:text-black hover:border-white transition-all duration-300">Cancel</button>
            <button type="submit" class="flex-1 px-6 py-3 bg-lime-500 text-black font-black text-[10px] uppercase tracking-[0.4em] hover:bg-lime-400 transition-all duration-300">Submit</button>
          </div>
        </form>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { reactive } from 'vue';

const props = defineProps({ isOpen: Boolean, job: Object });
const emit = defineEmits(['close', 'submit']);

const form = reactive({ name: '', email: '', portfolio: '', coverLetter: '' });

const close = () => emit('close');

const submit = () => {
  if (form.name && form.email) {
    emit('submit', { ...form });
    form.name = '';
    form.email = '';
    form.portfolio = '';
    form.coverLetter = '';
  }
};
</script>