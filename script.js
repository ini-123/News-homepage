(function(){
  // Toggle mobile menu open/close
  const menuBtn = document.querySelector('.menu-btn');

menuBtn.addEventListener('keydown', function(e){
  if(e.key === 'Enter' || e.key === ' '){
    e.preventDefault();
    menuBtn.click();
  }
});
  const nav = document.querySelector('.nav');
  if(!menuBtn || !nav) return;

  menuBtn.addEventListener('click', function(){
    const linksPanel = nav.querySelector('.links');
    const isOpen = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close menu when clicking outside the panel (optional)
  document.addEventListener('click', function(e){
    if(!nav.classList.contains('open')) return;
    const target = e.target;
    // if click is inside nav or button, ignore
    if(nav.contains(target) || menuBtn.contains(target)) return;
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });

  // Close on Escape key
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && nav.classList.contains('open')){
      nav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      menuBtn.focus();
    }
  });

  // Panel close button inside links
  const panelClose = nav.querySelector('.panel-close');
  if(panelClose){
    panelClose.addEventListener('click', function(e){
      e.stopPropagation();
      nav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      menuBtn.focus();
    });
  }

  // Close nav when any link inside the panel is clicked (allow navigation)
  const navLinks = nav.querySelectorAll('.links a');
  navLinks.forEach(link => {
    link.addEventListener('click', function(){
      // close the panel but don't prevent default navigation
      nav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });
})();
