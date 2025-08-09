// Spiral motion scripts — B1..B6
const cursor = document.getElementById('cursor');
window.addEventListener('mousemove', (e)=>{
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
});
['a','button','.magnetic','.work-card'].forEach(sel=>{
  document.querySelectorAll(sel).forEach(el=>{
    el.addEventListener('mouseenter', ()=> document.body.classList.add('cursor--active'));
    el.addEventListener('mouseleave', ()=> document.body.classList.remove('cursor--active'));
  });
});

// Smooth scroll (B4)
const lenis = new Lenis({ normalizeWheel:true, smoothWheel:true });
function raf(t){ lenis.raf(t); requestAnimationFrame(raf); } requestAnimationFrame(raf);

// GSAP setup
gsap.registerPlugin(ScrollTrigger, Flip);

// Kinetic headline (B1)
document.querySelectorAll('.split').forEach(el=>{
  const split = new SplitType(el, { types:'words,chars' });
  gsap.set(split.chars, { yPercent: 120, rotateX: 60, opacity: 0, transformOrigin:'0% 100%' });
  gsap.to(split.chars, {
    yPercent: 0, rotateX: 0, opacity: 1, ease: 'power3.out', duration: 0.8,
    stagger: { each: 0.02, from: 'random' }, delay: .15
  });
});

// Scroll scenes (B2) — fade & rise for sections
document.querySelectorAll('.section').forEach((sec, i)=>{
  gsap.from(sec, { opacity:0, y:30, duration:.8, ease:'power2.out',
    scrollTrigger:{ trigger: sec, start:'top 80%' } });
});
// Reveal elements
gsap.utils.toArray('.reveal').forEach(el=> {
  gsap.from(el, { y:24, opacity:0, duration:.6, ease:'power2.out',
    scrollTrigger:{ trigger: el, start:'top 85%' } });
});

// Magnetic hovers (B3)
const strength = 24;
document.querySelectorAll('.magnetic').forEach(btn=>{
  btn.addEventListener('mousemove', (e)=>{
    const r = btn.getBoundingClientRect();
    const x = ((e.clientX - r.left)/r.width  - .5) * strength;
    const y = ((e.clientY - r.top) /r.height - .5) * strength;
    btn.style.transform = `translate(${x}px, ${y}px)`;
  });
  btn.addEventListener('mouseleave', ()=> btn.style.transform = 'translate(0,0)');
});

// Grid morph (B5)
const overlay = document.getElementById('case-overlay');
const title = document.querySelector('.case-title');
const desc  = document.querySelector('.case-desc');
document.querySelectorAll('.work-card').forEach(card=>{
  card.addEventListener('click', ()=>{
    const state = Flip.getState(card);
    card.classList.toggle('is-open');
    Flip.from(state, { duration:.6, ease:'power2.inOut' });
    // Populate overlay with card content
    title.textContent = card.querySelector('.meta h3').textContent;
    desc.textContent  = card.querySelector('.meta p').textContent;
    overlay.hidden = false;
  });
});

document.querySelector('.case-close').addEventListener('click', ()=>{
  overlay.hidden = true;
  // Close any open card
  document.querySelectorAll('.work-card.is-open').forEach(c=> c.classList.remove('is-open'));
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Simple contact form
document.getElementById('contact-form').addEventListener('submit', (e)=>{
  e.preventDefault();
  alert('Thanks! We\'ll get back to you.');
});
