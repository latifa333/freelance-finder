<template>
  <div class="min-h-screen bg-white">
    <Navbar
      :saved-count="store.savedJobs.length"
      @home="handleHome"
      @show-saved="showSavedModal = true"
    />

    <HeroSection :job-count="store.jobs.length" @explore="scrollToJobs" />

    <CategorySection @select="handleCategorySelect" />

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div class="lg:col-span-1">
          <FilterSidebar
            :filters="store.filters"
            @filter="handleFilter"
            @reset="handleReset"
          />
        </div>

        <div class="lg:col-span-3">
          <div class="mb-8">
            <input
              v-model="searchInput"
              type="text"
              placeholder="Search jobs by title, company, or skills..."
              class="w-full px-6 py-4 border border-gray-200 rounded-lg focus:outline-none focus:border-lime-500 focus:ring-1 focus:ring-lime-500 text-gray-900 placeholder:text-gray-400 font-medium"
              @input="handleSearch"
            />
          </div>

          <div ref="jobsSection">
            <div v-if="store.loading" class="text-center py-16">
              <div
                class="inline-block w-8 h-8 border-2 border-lime-600 border-t-transparent rounded-full animate-spin"
              ></div>
              <p class="text-gray-500 mt-3">Loading jobs...</p>
            </div>

            <div v-else-if="store.error" class="text-center py-16 text-red-500">
              {{ store.error }}
            </div>

            <JobGrid
              v-else
              :jobs="store.filteredJobs"
              :loading="store.loading"
              :is-saved="store.isJobSaved"
              @save="handleSave"
              @apply="handleApply"
            />
          </div>
        </div>
      </div>
    </main>
    <CompaniesSection @select="handleCompanySelect" />

    <NewsletterSection />

    <Footer />

    <ApplyModal
      :is-open="store.showApplyModal"
      :job="store.selectedJob"
      @close="store.closeApplyModal"
      @submit="handleSubmit"
    />

    <SavedJobs
      :is-open="showSavedModal"
      :saved-jobs="store.savedJobs"
      @close="showSavedModal = false"
      @apply="handleApplyFromSaved"
      @remove="handleRemoveSaved"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useJobStore } from "./stores/jobStore";
import Navbar from "./components/Navbar.vue";
import HeroSection from "./components/HeroSection.vue";
import FilterSidebar from "./components/FilterSidebar.vue";
import JobGrid from "./components/JobGrid.vue";
import Footer from "./components/Footer.vue";
import ApplyModal from "./components/ApplyModal.vue";
import SavedJobs from "./components/SavedJobs.vue";
import CategorySection from "./components/CategorySection.vue";
import CompaniesSection from "./components/CompaniesSection.vue";
import NewsletterSection from "./components/NewsletterSection.vue";

const store = useJobStore();
const jobsSection = ref(null);
const showSavedModal = ref(false);
const searchInput = ref("");

let searchTimeout;

const handleFilter = (key, value) => {
  store.setFilter(key, value);
};

const handleReset = () => {
  store.resetFilters();
  searchInput.value = "";
};

const handleSearch = () => {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => {
    store.setFilter("search", searchInput.value);
  }, 300);
};

const handleSave = (job) => {
  store.saveJob(job);
};

const handleApply = (job) => {
  store.openApplyModal(job);
};

const handleApplyFromSaved = (job) => {
  showSavedModal.value = false;
  store.openApplyModal(job);
};

const handleRemoveSaved = (id) => {
  store.removeSavedJob(id);
};

const handleSubmit = (formData) => {
  store.submitApplication(formData);
};

const handleHome = () => {
  store.resetFilters();
  searchInput.value = "";
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const scrollToJobs = () => {
  jobsSection.value?.scrollIntoView({ behavior: "smooth", block: "start" });
};

const handleCategorySelect = (category) => {
  store.setFilter("category", category);
  scrollToJobs();
};

const handleCompanySelect = (company) => {
  store.setFilter("company", company);
  scrollToJobs();
};

onMounted(() => {
  store.fetchJobs();
  store.loadSavedJobs();
});
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>