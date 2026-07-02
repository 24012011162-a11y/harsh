// ---------- theme ----------
const root = document.documentElement;
const themeBtn = document.getElementById('themeToggle');
const savedTheme = localStorage_safe_get();
if (savedTheme) root.setAttribute('data-theme', savedTheme);

function localStorage_safe_get(){
  try { return localStorage.getItem('hva-theme'); } catch(e){ return null; }
}
function localStorage_safe_set(v){
  try { localStorage.setItem('hva-theme', v); } catch(e){}
}

if (themeBtn){
  themeBtn.addEventListener('click', () => {
    const cur = root.getAttribute('data-theme') || 'dark';
    const next = cur === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage_safe_set(next);
  });
}

// ---------- sticky nav shrink ----------
const nav = document.querySelector('.site-nav');
if (nav){
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive:true });
}

// ---------- mobile menu ----------
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
if (menuToggle && navLinks){
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// ---------- scroll reveal ----------
const revealEls = document.querySelectorAll('.reveal, .t-item, .river');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold:0.15 });
revealEls.forEach(el => io.observe(el));

// ---------- contact form -> mailto ----------
const form = document.getElementById('contactForm');
if (form){
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cf-name').value.trim();
    const email = document.getElementById('cf-email').value.trim();
    const message = document.getElementById('cf-message').value.trim();
    const subject = encodeURIComponent(`Message from ${name || 'website visitor'}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:connectwithharshvardhan@gmail.com?subject=${subject}&body=${body}`;
    showToast('Opening your email client…');
  });
}

function showToast(msg){
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

// ---------- current year ----------
document.querySelectorAll('.year').forEach(el => { el.textContent = new Date().getFullYear(); });
