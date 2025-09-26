// Smooth scroll for hash links and basic click hooks
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute('href').slice(1);
  const el = document.getElementById(id);
  if (el) {
    e.preventDefault();
    el.scrollIntoView({behavior:'smooth', block:'start'});
  }
});

// Simple event hooks (replace with real analytics)
['mint-media','global','mint-asset'].forEach(id => {
  document.querySelectorAll(`a[href="#${id}"]`).forEach(a => {
    a.addEventListener('click', ()=> {
      console.log('CTA click:', id);
    });
  });
});
