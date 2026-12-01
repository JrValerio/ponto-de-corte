'use strict';
const rates = {
  geral: '',
  corte: 'Corte (R$ 50, 45 min)',
  barba: 'Barba (R$ 40, 30 min)',
  combo: 'Combo (R$ 80, 70 min)',
};
const modal = document.querySelector('#booking');
const service = document.querySelector('#booking-service');
const barber = document.querySelector('#booking-barber');
const preview = document.querySelector('#booking-message');
const link = document.querySelector('#booking-url');
let trigger;
function updatePreview() {
  const selected = rates[service.value];
  const message = `Olá! Quero agendar ${selected || 'um horário'}${barber.value ? ` com ${barber.value}` : ''} na Ponto de Corte. Quais horários estão disponíveis?`;
  preview.textContent = message;
  link.textContent = `https://wa.me/5511999999999?text=${encodeURIComponent(message)}`;
}
document.querySelectorAll('[data-book]').forEach(button => button.addEventListener('click', () => {
  trigger = button;
  service.value = button.dataset.book;
  barber.value = button.dataset.barber ?? '';
  modal.querySelector('details').open = false;
  updatePreview();
  modal.showModal();
}));
[service, barber].forEach(field => field.addEventListener('change', updatePreview));
modal.addEventListener('close', () => trigger?.focus());
let startOutside = false;
modal.addEventListener('pointerdown', event => { startOutside = event.target === modal; });
modal.addEventListener('click', event => { if (startOutside && event.target === modal) modal.close(); });

const filters = [...document.querySelectorAll('[data-filter]')];
const items = [...document.querySelectorAll('[data-style]')];
filters.forEach(filter => filter.addEventListener('click', () => {
  filters.forEach(item => item.setAttribute('aria-pressed', String(item === filter)));
  let count = 0;
  items.forEach(item => {
    item.hidden = filter.dataset.filter !== 'todos' && item.dataset.style !== filter.dataset.filter;
    if (!item.hidden) count++;
  });
  document.querySelector('#gallery-status').textContent = count === 1 ? '1 referência exibida.' : `${count} referências exibidas.`;
}));
const root = document.documentElement;
const header = document.querySelector('.site-header');
const fixed = document.querySelector('#mobile-cta');
function measure() {
  root.style.setProperty('--header-height', `${Math.ceil(header.getBoundingClientRect().height)}px`);
  // The measured bar already includes the device safe-area padding.
  root.style.setProperty('--cta-height', `${Math.ceil(fixed.getBoundingClientRect().height)}px`);
}
measure();
const observer = new ResizeObserver(measure);
observer.observe(header);
observer.observe(fixed);
window.addEventListener('resize', measure);


document.querySelectorAll('.photo img').forEach(img => {
  function fallback() { img.parentElement.classList.add('is-broken'); }
  img.addEventListener('error', fallback, {once:true});
  if (img.complete && img.naturalWidth === 0) fallback();
});
