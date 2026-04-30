<template>
  <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 sticky top-24">
    <h3 class="font-semibold text-gray-900 mb-4">Filters</h3>
    
    <div class="space-y-4">
      <div>
        <label class="text-sm text-gray-600 block mb-2">Category</label>
        <select 
          :value="filters.category"
          @change="$emit('filter', 'category', $event.target.value)"
          class="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-lime-500 focus:ring-1 focus:ring-lime-500"
        >
          <option value="all">All Categories</option>
          <option value="frontend">Frontend</option>
          <option value="backend">Backend</option>
          <option value="design">Design</option>
          <option value="mobile">Mobile</option>
        </select>
      </div>
      
      <div>
        <label class="text-sm text-gray-600 block mb-2">Job Type</label>
        <select 
          :value="filters.jobType"
          @change="$emit('filter', 'jobType', $event.target.value)"
          class="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-lime-500 focus:ring-1 focus:ring-lime-500"
        >
          <option value="all">All Types</option>
          <option value="full-time">Full-time</option>
          <option value="part-time">Part-time</option>
          <option value="contract">Contract</option>
        </select>
      </div>
      
      <div>
        <label class="text-sm text-gray-600 block mb-2">Min Budget ($/hr)</label>
        <select 
          :value="filters.minBudget"
          @change="$emit('filter', 'minBudget', $event.target.value)"
          class="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-lime-500 focus:ring-1 focus:ring-lime-500"
        >
          <option value="">Any</option>
          <option value="30">$30+</option>
          <option value="50">$50+</option>
          <option value="80">$80+</option>
          <option value="100">$100+</option>
        </select>
      </div>
      
      <button 
        @click="$emit('reset')"
        class="relative w-full py-3 bg-gray-900 text-white font-black text-xs uppercase tracking-[0.6em] active:scale-95 overflow-hidden whitespace-nowrap border-2 border-gray-900 hover:border-lime-500 transition-all duration-300"
      >
        Reset Filters
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({ filters: Object });
defineEmits(['filter', 'reset']);
</script>