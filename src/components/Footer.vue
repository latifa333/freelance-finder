<template>
  <footer class="bg-[#030303] border-t border-white/5 py-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <div class="flex items-center gap-3 mb-4">
            <div class="relative flex h-10 w-10 items-center justify-center">
              <svg class="absolute inset-0 w-full h-full text-lime-500" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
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
          <p class="text-white/30 text-sm leading-relaxed">Find remote freelance opportunities from top companies worldwide.</p>
        </div>
        
        <div>
          <h4 class="font-black mb-5 text-white/60 text-[10px] uppercase tracking-[0.3em]">Quick Links</h4>
          <ul class="space-y-3">
            <li><a href="#" class="text-white/40 text-[11px] font-bold uppercase tracking-[0.15em] hover:text-lime-500 transition-colors">Browse Jobs</a></li>
            <li><a href="#" class="text-white/40 text-[11px] font-bold uppercase tracking-[0.15em] hover:text-lime-500 transition-colors">For Employers</a></li>
            <li><a href="#" class="text-white/40 text-[11px] font-bold uppercase tracking-[0.15em] hover:text-lime-500 transition-colors">Pricing</a></li>
          </ul>
        </div>
        
        <div>
          <h4 class="font-black mb-5 text-white/60 text-[10px] uppercase tracking-[0.3em]">Resources</h4>
          <ul class="space-y-3">
            <li><a href="#" class="text-white/40 text-[11px] font-bold uppercase tracking-[0.15em] hover:text-lime-500 transition-colors">Blog</a></li>
            <li><a href="#" class="text-white/40 text-[11px] font-bold uppercase tracking-[0.15em] hover:text-lime-500 transition-colors">FAQ</a></li>
            <li><a href="#" class="text-white/40 text-[11px] font-bold uppercase tracking-[0.15em] hover:text-lime-500 transition-colors">Support</a></li>
          </ul>
        </div>
        
        <div>
          <h4 class="font-black mb-5 text-white/60 text-[10px] uppercase tracking-[0.3em]">Contact</h4>
          <ul class="space-y-3">
            <li class="flex items-center gap-2 text-white/40 text-[11px] font-bold uppercase tracking-[0.15em]">
              <svg class="w-3 h-3 text-white/30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 6L12 13L2 6M22 6V18C22 19.1046 21.1046 20 20 20H4C2.89543 20 2 19.1046 2 18V6M22 6L12 13L2 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              hello@freelancegigs.com
            </li>
            <li class="flex items-center gap-2 text-white/40 text-[11px] font-bold uppercase tracking-[0.15em]">
              <svg class="w-3 h-3 text-white/30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 16.92V19C22.001 19.5933 21.8471 20.1773 21.5546 20.6902C21.2621 21.2032 20.8423 21.6263 20.3395 21.9145C19.8366 22.2027 19.2693 22.3458 18.6933 22.3271C18.1173 22.3084 17.5599 22.1285 17.075 21.807C14.3629 20.0252 12.0097 17.6649 10.193 14.925C9.86867 14.4415 9.68691 13.8844 9.66607 13.308C9.64523 12.7317 9.7861 12.1634 10.074 11.66C10.3619 11.1567 10.785 10.7364 11.2983 10.4438C11.8115 10.1512 12.3958 9.99728 12.989 9.99799H15C15.2652 9.99919 15.5196 9.89398 15.7071 9.7072C15.8946 9.52043 16 9.26633 16 9.00099V6.99999C16 6.73478 16.1054 6.48077 16.2929 6.29413C16.4804 6.10749 16.7348 6.00299 17 6.00299H19C19.2652 6.00299 19.5196 5.89777 19.7071 5.71099C19.8946 5.52422 20 5.27019 20 5.00499V2.96899C19.9996 2.71814 19.9121 2.47567 19.7539 2.28522C19.5957 2.09477 19.377 1.96813 19.135 1.92699C17.9739 1.74173 16.7926 1.82692 15.668 2.17686C14.5434 2.52681 13.5088 3.13145 12.649 3.93517C11.666 4.84891 10.8649 5.93775 10.29 7.14299C9.7144 8.34539 9.33531 9.63272 9.16602 10.956C9.13402 11.227 9.10002 11.5 9.10002 11.774M4 4L20 20M4 20L20 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              +1 (555) 123-4567
            </li>
          </ul>
          <div class="flex gap-4 mt-6">
            <a href="#" class="text-white/30 hover:text-lime-500 transition-colors">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 2H15C12.2386 2 10 4.23858 10 7V10H7V14H10V22H14V14H17L18 10H14V7C14 6.73478 14.1054 6.48043 14.2929 6.29289C14.4804 6.10536 14.7348 6 15 6H18V2Z"/>
              </svg>
            </a>
            <a href="#" class="text-white/30 hover:text-lime-500 transition-colors">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 4.00002C22 4.00002 21.3 6.10002 20 7.40002C21.6 17.4 14.6 22 7 20C5.1 19.5 3.3 18.2 2 16.5C5.4 17.1 8.5 16.1 10.5 14C7.9 13.9 6.1 12.4 5.5 10C6.9 10.5 7.9 10.2 9 9.5C6 8.9 4.1 6.5 4.5 3.5C6.4 5.2 8.3 6.2 11 6.5C10.4 5.2 10.2 3.7 11 2.5C12 1.1 14.2 1.1 15.5 2.5C16.5 2.2 17.6 1.8 18.5 1.3C18.2 2.4 17.5 3.3 16.7 3.8C17.8 3.7 18.9 3.4 20 3C19.5 4 18.8 4.8 18 5.5C19.5 5.3 20.8 4.8 22 4.5V4.00002Z"/>
              </svg>
            </a>
            <a href="#" class="text-white/30 hover:text-lime-500 transition-colors">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 8C17.5913 8 19.1174 8.63214 20.2426 9.75736C21.3679 10.8826 22 12.4087 22 14V21H18V14C18 13.4696 17.7893 12.9609 17.4142 12.5858C17.0391 12.2107 16.5304 12 16 12C15.4696 12 14.9609 12.2107 14.5858 12.5858C14.2107 12.9609 14 13.4696 14 14V21H10V14C10 12.4087 10.6321 10.8826 11.7574 9.75736C12.8826 8.63214 14.4087 8 16 8Z"/>
                <path d="M6 9H2V21H6V9Z"/>
                <path d="M4 6C5.10457 6 6 5.10457 6 4C6 2.89543 5.10457 2 4 2C2.89543 2 2 2.89543 2 4C2 5.10457 2.89543 6 4 6Z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
      
      <div class="pt-8 mt-8 border-t border-white/5 text-center">
        <p class="text-white/20 text-[9px] font-black uppercase tracking-[0.3em]">Jobs provided by <a href="https://remotive.com" target="_blank" class="hover:text-lime-500 transition-colors">Remotive</a></p>
      </div>
    </div>
  </footer>
</template>