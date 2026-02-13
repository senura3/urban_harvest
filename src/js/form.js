const form = document.getElementById('signupForm');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('fullName');
    const email = document.getElementById('email');
    const plan = document.getElementById('plan');
    const agree = document.getElementById('agree');

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const planError = document.getElementById('planError');
    const agreeError = document.getElementById('agreeError');
    const successMsg = document.getElementById('successMsg');

    let ok = true;

    if (!name.value.trim()) { nameError.classList.remove('hidden'); ok = false; }
    else nameError.classList.add('hidden');

    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
    if (!validEmail) { emailError.classList.remove('hidden'); ok = false; }
    else emailError.classList.add('hidden');

    if (!plan.value) { planError.classList.remove('hidden'); ok = false; }
    else planError.classList.add('hidden');

    if (!agree.checked) { agreeError.classList.remove('hidden'); ok = false; }
    else agreeError.classList.add('hidden');

    if (ok) {
      successMsg.classList.remove('hidden');
      form.reset();
    } else {
      successMsg.classList.add('hidden');
    }
  });
}
