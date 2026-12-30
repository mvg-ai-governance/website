document.documentElement.classList.add('js');
const toggle=document.querySelector('.menu-toggle'),menu=document.querySelector('#mobile-menu');
const institutionalMenus=[...document.querySelectorAll('.institution-menu')];
function closeInstitutionalMenus(except=null){institutionalMenus.forEach(item=>{if(item!==except)item.open=false;});}
function setMenu(open) {
  if(!toggle||!menu)return;
  menu.classList.toggle('visible', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? toggle.dataset.menuClose : toggle.dataset.menuOpen);
  toggle.textContent = open ? '×' : '☰';
  if(!open)closeInstitutionalMenus();
}
if(toggle&&menu){toggle.addEventListener('click',()=>setMenu(toggle.getAttribute('aria-expanded')!=='true'));menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));}
// Native details remains keyboard and touch accessible without JavaScript.
institutionalMenus.forEach(item=>item.addEventListener('toggle',()=>{if(item.open)closeInstitutionalMenus(item);}));
document.addEventListener('click',e=>{institutionalMenus.forEach(item=>{if(item.open&&!item.contains(e.target))item.open=false;});});
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return;
  const active=institutionalMenus.find(item=>item.open);
  if(active){active.open=false;active.querySelector('summary').focus();return;}
  if(toggle&&toggle.getAttribute('aria-expanded')==='true'){setMenu(false);toggle.focus();}
});

// Animate only content entering the viewport after initial rendering.
(() => {
  if (!('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const elements = document.querySelectorAll(
    '.section > .wrap > h2, .section > .wrap > .sub, ' +
    '.section .split > div, .section .card, .section .function-title, ' +
    '.section .bottomlink, .support .wrap > div, .support .btn'
  );
  const observer = new IntersectionObserver((entries, io) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.remove('reveal-pending');
      entry.target.classList.add('reveal-in');
      io.unobserve(entry.target);
    });
  }, {
    // Trigger when the element reaches 18% above the bottom of the viewport.
    rootMargin: `0px 0px -${Math.round(window.innerHeight * 0.18)}px 0px`,
    threshold: 0.01
  });
  elements.forEach(el => {
    const bounds = el.getBoundingClientRect();
    // Keep the initially visible content (and anything above it) available.
    if (bounds.top < window.innerHeight) return;
    if (el.matches('.card') && window.matchMedia('(min-width: 901px)').matches) {
      const index = Array.from(el.parentElement.children).indexOf(el);
      el.style.setProperty('--reveal-delay', Math.min(index, 4) * 90 + 'ms');
    }
    observer.observe(el);
    el.classList.add('reveal-pending');
  });
})();
