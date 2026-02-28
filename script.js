function openModal() {
  const overlay = document.getElementById('modal-overlay');
  const content = document.getElementById('modal-content');
  const viewSearch = document.getElementById('view-search');
  const viewVerify = document.getElementById('view-verify');
  const modalInput = document.getElementById('modal-input');
  const searchBtn = document.getElementById('modal-search');
  
  // Reset to search view
  viewSearch.classList.remove('hidden', 'opacity-0', 'scale-95');
  viewSearch.classList.add('opacity-100', 'scale-100');
  
  viewVerify.classList.add('hidden', 'opacity-0', 'scale-95');
  viewVerify.classList.remove('opacity-100', 'scale-100');
  
  // Reset input and button
  modalInput.value = '';
  searchBtn.classList.add('bg-[#e5e7eb]', 'text-[#9ca3af]', 'cursor-not-allowed');
  searchBtn.classList.remove('bg-[#d0e1f9]', 'text-[#2b7de9]', 'hover:bg-[#c0d5f0]', 'cursor-pointer');

  document.body.classList.add('overflow-hidden');
  
  overlay.classList.remove('hidden');
  // Trigger reflow
  void overlay.offsetWidth;
  
  overlay.classList.remove('opacity-0');
  content.classList.remove('scale-95');
  content.classList.add('scale-100');
}

function closeModal() {
  const overlay = document.getElementById('modal-overlay');
  const content = document.getElementById('modal-content');
  
  document.body.classList.remove('overflow-hidden');
  
  overlay.classList.add('opacity-0');
  content.classList.remove('scale-100');
  content.classList.add('scale-95');
  
  setTimeout(() => {
    overlay.classList.add('hidden');
  }, 300);
}

document.addEventListener('DOMContentLoaded', () => {
  // Add click listeners to cards
  const cards = document.querySelectorAll('.player-card');
  cards.forEach(card => {
    card.addEventListener('click', () => {
      openModal();
    });
  });
  
  // Modal listeners
  const modalInput = document.getElementById('modal-input');
  const searchBtn = document.getElementById('modal-search');
  const viewSearch = document.getElementById('view-search');
  const viewVerify = document.getElementById('view-verify');

  modalInput.addEventListener('input', (e) => {
    if (e.target.value.length >= 3) {
      // Active state (same as Cancel button)
      searchBtn.classList.remove('bg-[#e5e7eb]', 'text-[#9ca3af]', 'cursor-not-allowed');
      searchBtn.classList.add('bg-[#d0e1f9]', 'text-[#2b7de9]', 'hover:bg-[#c0d5f0]', 'cursor-pointer');
    } else {
      // Disabled state
      searchBtn.classList.add('bg-[#e5e7eb]', 'text-[#9ca3af]', 'cursor-not-allowed');
      searchBtn.classList.remove('bg-[#d0e1f9]', 'text-[#2b7de9]', 'hover:bg-[#c0d5f0]', 'cursor-pointer');
    }
  });

  searchBtn.addEventListener('click', () => {
    if (!searchBtn.classList.contains('cursor-not-allowed')) {
      // Animate out search view
      viewSearch.classList.remove('opacity-100', 'scale-100');
      viewSearch.classList.add('opacity-0', 'scale-95');

      setTimeout(() => {
        // Hide search view and show verify view
        viewSearch.classList.add('hidden');
        viewVerify.classList.remove('hidden');
        
        // Trigger reflow
        void viewVerify.offsetWidth;

        // Animate in verify view
        viewVerify.classList.remove('opacity-0', 'scale-95');
        viewVerify.classList.add('opacity-100', 'scale-100');
      }, 300); // Wait for fade out
    }
  });

  document.getElementById('modal-cancel').addEventListener('click', closeModal);
  document.getElementById('modal-overlay').addEventListener('click', (e) => {
    if (e.target.id === 'modal-overlay') {
      closeModal();
    }
  });
});
