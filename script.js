const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(opened));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

const modal = document.getElementById('lead-modal');
const closeModal = () => { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); };
document.querySelectorAll('.open-modal').forEach(button => button.addEventListener('click', () => {
  modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false');
  modal.querySelector('input[name="name"]').focus();
}));
document.querySelector('.modal-close')?.addEventListener('click', closeModal);
document.querySelector('.modal-backdrop')?.addEventListener('click', closeModal);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

document.getElementById('lead-form')?.addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  const message = e.currentTarget.querySelector('.form-message');
  message.textContent = `Спасибо, ${data.get('name')}! Форма работает в демо-режиме: подключите CRM или почтовый обработчик для отправки заявок.`;
  e.currentTarget.reset();
});
document.getElementById('property-search')?.addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  alert(`${data.get('goal')}: ${data.get('type')}. Для подбора оставьте заявку — мы свяжемся с вами.`);
});
