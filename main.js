function selectType(btn){
  document.querySelectorAll('.type-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
}

// Mobile navbar toggle
const burgerBtn = document.getElementById('burgerBtn');
const navLinks = document.getElementById('navLinks');

if (burgerBtn && navLinks) {
  const burgerIcon = burgerBtn.querySelector('.burger-icon');
  const closeIcon = burgerBtn.querySelector('.close-icon');

  function closeMenu(){
    navLinks.classList.remove('open');
    burgerBtn.setAttribute('aria-expanded', 'false');
    burgerIcon.style.display = 'block';
    closeIcon.style.display = 'none';
  }

  function openMenu(){
    navLinks.classList.add('open');
    burgerBtn.setAttribute('aria-expanded', 'true');
    burgerIcon.style.display = 'none';
    closeIcon.style.display = 'block';
  }

  burgerBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.contains('open');
    isOpen ? closeMenu() : openMenu();
  });

  // Close the mobile menu whenever a nav link is tapped
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close the mobile menu if the viewport is resized back to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 640) closeMenu();
  });
}

document.querySelectorAll('.day-pill').forEach(p=>{
  p.addEventListener('click', ()=>{
    document.querySelectorAll('.day-pill').forEach(x=>x.classList.remove('active'));
    p.classList.add('active');
  });
});
document.querySelectorAll('.mini-doc').forEach(d=>{
  d.addEventListener('click', ()=>{
    document.querySelectorAll('.mini-doc').forEach(x=>x.classList.remove('active'));
    d.classList.add('active');
  });
});
document.querySelectorAll('.slot.free').forEach(slot=>{
  slot.addEventListener('click', ()=>{
    document.querySelectorAll('.slot.free').forEach(s=>{s.style.background='#fff'; s.style.color='var(--ink)'; s.style.borderColor='var(--line)';});
    slot.style.background='var(--teal)'; slot.style.color='#fff'; slot.style.borderColor='var(--teal)';
  });
});