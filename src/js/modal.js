const modal = document.getElementById('modal');
const openBtns = document.querySelectorAll('[data-modal-open]');
const closeBtn = document.getElementById('close-modal');
const okBtn = document.getElementById('modal-ok');

function closeModal() { modal?.classList.add('hidden'); }
function openModal() { modal?.classList.remove('hidden'); }

openBtns.forEach(b => b.addEventListener('click', openModal));
closeBtn?.addEventListener('click', closeModal);
okBtn?.addEventListener('click', closeModal);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});
modal?.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
