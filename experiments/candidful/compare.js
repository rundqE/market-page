// Local review shortcuts. No toolbar or extra space on the artboard.
const variants = ['quiet-meridian', 'solar-wind', 'moonshower'];
const page = document.body;

document.addEventListener('keydown', (event) => {
  if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;

  if (['1', '2', '3'].includes(event.key)) {
    const variant = variants[Number(event.key) - 1];
    if (!page.classList.contains(variant)) {
      location.href = `${variant}.html`;
    }
  }
});
