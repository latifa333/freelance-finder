import { defineStore } from 'pinia';

export const useJobStore = defineStore('job', {
  state: () => ({
    jobs: [],
    savedJobs: [],
    loading: false,
    error: null,
    filters: {
      search: '',
      category: 'all',
      jobType: 'all',
      company: 'all',
    },
    selectedJob: null,
    showApplyModal: false,
  }),

  getters: {
    filteredJobs: (state) => {
      let filtered = [...state.jobs];

      if (state.filters.search) {
        const searchLower = state.filters.search.toLowerCase();
        filtered = filtered.filter(job =>
          job.title?.toLowerCase().includes(searchLower) ||
          job.company_name?.toLowerCase().includes(searchLower) ||
          job.description?.toLowerCase().includes(searchLower)
        );
      }

      if (state.filters.category !== 'all') {
        filtered = filtered.filter(job => {
          const jobCategory = job.category?.toLowerCase() || '';
          const filterCategory = state.filters.category.toLowerCase();
          if (filterCategory === 'software development' && jobCategory.includes('software')) return true;
          if (filterCategory === 'customer service' && jobCategory.includes('customer')) return true;
          return jobCategory.includes(filterCategory);
        });
      }

      if (state.filters.jobType !== 'all') {
        filtered = filtered.filter(job =>
          job.job_type?.toLowerCase() === state.filters.jobType.toLowerCase()
        );
      }

      if (state.filters.company !== 'all') {
        filtered = filtered.filter(job =>
          job.company_name?.toLowerCase().includes(state.filters.company.toLowerCase())
        );
      }

      return filtered;
    },

    savedJobIds: (state) => {
      return new Set(state.savedJobs.map(job => job.id));
    },

    isJobSaved: (state) => (id) => {
      return state.savedJobs.some(job => job.id === id);
    },
  },

  actions: {
    async fetchJobs() {
      this.loading = true;
      this.error = null;

      try {
        const response = await fetch('https://remotive.com/api/remote-jobs');
        const data = await response.json();
        
        if (data.jobs && Array.isArray(data.jobs)) {
          const jobs = data.jobs.map(job => ({
            id: job.id,
            title: job.title,
            company_name: job.company_name,
            logo: job.company_logo || 'https://placehold.co/100x100?text=Company',
            candidate_required_location: job.candidate_required_location || 'Worldwide',
            job_type: job.job_type || 'Full-time',
            salary: job.salary || 'Competitive',
            description: job.description?.replace(/<[^>]*>/g, '').slice(0, 400),
            url: job.url,
            category: job.category || 'Other',
            publication_date: job.publication_date,
          }));
          
          this.jobs = jobs;
        } else {
          this.jobs = [];
        }
      } catch (error) {
        this.error = 'Failed to load jobs. Please refresh the page.';
        console.error(error);
      } finally {
        this.loading = false;
      }
    },

    saveJob(job) {
      if (!this.savedJobs.some(j => j.id === job.id)) {
        this.savedJobs.unshift(job);
        localStorage.setItem('saved-gigs', JSON.stringify(this.savedJobs));
      }
    },

    removeSavedJob(id) {
      this.savedJobs = this.savedJobs.filter(job => job.id !== id);
      localStorage.setItem('saved-gigs', JSON.stringify(this.savedJobs));
    },

    loadSavedJobs() {
      const saved = localStorage.getItem('saved-gigs');
      if (saved) {
        this.savedJobs = JSON.parse(saved);
      }
    },

    setFilter(key, value) {
      this.filters[key] = value;
    },

    resetFilters() {
      this.filters = {
        search: '',
        category: 'all',
        jobType: 'all',
        company: 'all',
      };
    },

    openApplyModal(job) {
      this.selectedJob = job;
      this.showApplyModal = true;
    },

    closeApplyModal() {
      this.selectedJob = null;
      this.showApplyModal = false;
    },

    submitApplication(formData) {
      console.log('Application submitted:', {
        job: this.selectedJob?.title,
        company: this.selectedJob?.company_name,
        ...formData
      });
      alert('✅ Application submitted! The employer will contact you soon.');
      this.closeApplyModal();
    },
  },
});