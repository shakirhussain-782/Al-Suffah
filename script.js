document.getElementById('navToggle').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});

document.getElementById('admissionForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.target;
  const data = Object.fromEntries(new FormData(form));
  const msg = document.getElementById('formMsg');
  if (!data.studentName || !data.fatherName || !data.dob || !data.gender || !data.class || !data.phone || !data.address) {
    msg.textContent = 'Please fill all required fields.';
    msg.className = 'form-msg error';
    return;
  }
  msg.textContent = 'Application submitted successfully! We will contact you soon.';
  msg.className = 'form-msg success';
  form.reset();
});

const popup = document.getElementById('admissionPopup');
const closePopup = () => popup.classList.remove('show');
document.getElementById('popupClose').addEventListener('click', closePopup);
document.getElementById('popupApply').addEventListener('click', closePopup);
window.addEventListener('load', () => {
  popup.classList.add('show');
  setTimeout(closePopup, 4500);
});
document.getElementById('enquiryForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const msg = document.getElementById('enqMsg');
  msg.textContent = 'Message sent! We will get back to you shortly.';
  msg.className = 'form-msg success';
  e.target.reset();
});

document.querySelectorAll('#navLinks a').forEach(function(a){ a.addEventListener('click', function(){ document.getElementById('navLinks').classList.remove('open'); }); });
