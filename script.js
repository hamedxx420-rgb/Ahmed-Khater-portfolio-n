
const yearSpan = document.getElementById('year');
if (yearSpan) yearSpan.textContent = new Date().getFullYear();
const themeToggle = document.getElementById('themeToggle');
function setTheme(isDark){ document.body.classList.toggle('dark', isDark); themeToggle.textContent = isDark ? '☾' : '☀'; }
setTheme(true);
themeToggle.addEventListener('click',()=>{ const dark = !document.body.classList.contains('dark'); setTheme(dark); });

// Active link while scrolling
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('header nav a');
const observer = new IntersectionObserver((entries)=>{
  entries.forEach((entry)=>{
    const id = entry.target.getAttribute('id');
    const link = document.querySelector(`header nav a[href="#${id}"]`);
    if (entry.isIntersecting && link){ navLinks.forEach(a=>a.classList.remove('active')); link.classList.add('active'); }
  });
},{rootMargin:'-40% 0px -50% 0px', threshold: 0.01});
sections.forEach(sec=>observer.observe(sec));

// Simple reveal on scroll
const rev = document.querySelectorAll('.reveal');
const rObs = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); rObs.unobserve(e.target);} });
},{threshold:0.12});
rev.forEach(el=>rObs.observe(el));

// Simple filters
const fBtns = document.querySelectorAll('.filters [data-filter]');
const cards = document.querySelectorAll('.projects-grid .project-card');
fBtns.forEach(b=>{
  b.addEventListener('click',()=>{
    const sel = b.dataset.filter;
    cards.forEach(c=>{ c.style.display = (sel==='*' || c.classList.contains(sel.slice(1))) ? '' : 'none'; });
  });
});
