const intro = document.querySelector('.intro');
const details = document.querySelector('.details');
const links = document.querySelectorAll('.nav-links a');
const panels = [...document.querySelectorAll('.details > section')];

function showSelection() {
  const target = document.getElementById(location.hash.slice(1));
  const active = target?.closest('.details > section');
  intro.hidden = Boolean(active);
  details.hidden = !active;
  panels.forEach(panel => { panel.hidden = panel !== active; });
  links.forEach(link => {
    if (link.hash === `#${active?.id ?? 'top'}`) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  if (target?.matches('#portfolio article')) target.scrollIntoView();
}

showSelection();
window.addEventListener('hashchange', showSelection);

const backToTop = document.querySelector('#portfolio footer a');
backToTop.addEventListener('click', event => {
  event.preventDefault();
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelector('.nav-links a[href="#portfolio"]').focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
});

const copyEmail = document.querySelector('.copy-email');
const copyStatus = document.querySelector('.copy-status');
let copyTimer;

copyEmail.addEventListener('click', async () => {
  const address = copyEmail.textContent;
  clearTimeout(copyTimer);
  copyStatus.textContent = '';

  try {
    await navigator.clipboard.writeText(address);
    copyStatus.textContent = 'Copied!';
    copyTimer = setTimeout(() => { copyStatus.textContent = ''; }, 2000);
  } catch {
    window.prompt('Copy this email address:', address);
  }
});

const form = document.querySelector('form');
form.addEventListener('submit', event => {
  event.preventDefault();
  const {name, email, message} = Object.fromEntries(new FormData(form));
  const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
  location.href = `${form.action}?subject=Game%20marketing%20enquiry&body=${body}`;
});
