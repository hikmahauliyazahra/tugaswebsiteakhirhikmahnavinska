const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuToggle.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', open);
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

const sections = [...document.querySelectorAll('main section[id]')];
const navItems = [...document.querySelectorAll('.nav-links a')];
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
  let current = 'beranda';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 180) current = section.id;
  });
  navItems.forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + current));
}, { passive: true });

const bubbleField = document.createElement('div');
bubbleField.className = 'bubble-field';
document.body.prepend(bubbleField);

const bubbleColors = ['sage', 'peach', 'yellow'];
for (let i = 0; i < 14; i++) {
  const bubble = document.createElement('span');
  const size = 18 + Math.random() * 48;
  bubble.className = `floating-bubble ${bubbleColors[i % bubbleColors.length]}`;
  bubble.style.width = `${size}px`;
  bubble.style.height = `${size}px`;
  bubble.style.left = `${Math.random() * 96}%`;
  bubble.style.animationDuration = `${10 + Math.random() * 14}s`;
  bubble.style.animationDelay = `${-Math.random() * 16}s`;
  bubble.style.setProperty('--drift', `${-50 + Math.random() * 100}px`);
  bubbleField.appendChild(bubble);
}
