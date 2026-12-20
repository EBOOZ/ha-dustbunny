const $ = (id) => document.getElementById(id);

// The living room. The same sums as the app, for a chore that comes back every 7 days:
// half clean on the day it is due, and empty a week later.
const EVERY = 7;
const days = $('days');
const bunnies = document.querySelectorAll('.lodger');

function showDust() {
  const n = Number(days.value);
  const clean = Math.max(0, 1 - n / EVERY / 2);
  const [word, color, count] = clean >= 0.7 ? ['Dust-free', '#23895c', 0] : clean >= 0.45 ? ['Getting dusty', '#b36b00', 1] : ['Bunny alert', '#c23a31', clean < 0.2 ? 3 : 2];
  const ago = n === 0 ? 'today' : n === 1 ? 'yesterday' : `${n} days ago`;
  $('days-text').textContent = ago;
  days.setAttribute('aria-valuetext', ago);
  if ($('word').textContent !== word) $('word').textContent = word;
  $('bar').style.width = `${Math.max(3, clean * 100)}%`;
  $('bar').style.background = color;
  bunnies.forEach((bunny, i) => bunny.classList.toggle('in', i < count));
}
days.addEventListener('input', showDust);
$('vacuum').addEventListener('click', () => { days.value = 0; showDust(); });
showDust(); // a browser may have kept the position of the slider

// The slides. Without JavaScript you can still scroll through them.
const slides = $('slides');
const buttons = [...document.querySelectorAll('[data-slide]')];
const middle = (el) => el.offsetLeft + el.offsetWidth / 2;
buttons.forEach((button, i) => button.addEventListener('click', () => {
  slides.scrollTo({ left: middle(slides.children[i]) - slides.offsetLeft - slides.clientWidth / 2, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}));
slides.addEventListener('scroll', () => {
  const at = slides.scrollLeft + slides.offsetLeft + slides.clientWidth / 2;
  const nearest = [...slides.children].reduce((best, el, i, all) => (Math.abs(middle(el) - at) < Math.abs(middle(all[best]) - at) ? i : best), 0);
  buttons.forEach((button, i) => (i === nearest ? button.setAttribute('aria-current', 'true') : button.removeAttribute('aria-current')));
}, { passive: true });
