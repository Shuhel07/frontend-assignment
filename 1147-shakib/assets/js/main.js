const drawer = document.getElementById('navDrawer');

drawer.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    bootstrap.Offcanvas.getInstance(drawer)?.hide();
  }
});

AOS.init({
  duration: 1000,
  once: true,
  disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches
});
