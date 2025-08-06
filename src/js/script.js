// Mobile menu toggle logic for plain HTML
const mobileMenuButton = document.getElementById("mobileMenuButton");
const mobileMenu = document.getElementById("mobileMenu");
function closeMobileMenu() {
  mobileMenu.classList.remove("max-h-96", "opacity-100", "mt-4");
  mobileMenu.classList.add("max-h-0", "opacity-0", "overflow-hidden");
}
mobileMenuButton.addEventListener("click", function () {
  if (mobileMenu.classList.contains("max-h-0")) {
    mobileMenu.classList.remove("max-h-0", "opacity-0", "overflow-hidden");
    mobileMenu.classList.add("max-h-96", "opacity-100", "mt-4");
  } else {
    closeMobileMenu();
  }
});

const contactForm = document.getElementById("contactForm");
const formResult = document.getElementById("formResult");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const name = contactForm.name.value;
  const email = contactForm.email.value;
  const message = contactForm.message.value;

  // Simpan ke localStorage
  localStorage.setItem(
    "contactFormData",
    JSON.stringify({ name, email, message })
  );

  // Tampilkan ke DOM
  formResult.innerHTML = `
    <div style="margin-top:1rem;padding:1rem;border-radius:8px;background:#f5f5f5;">
      <strong>Data Terkirim:</strong><br>
      Nama: ${name}<br>
      Email: ${email}<br>
      Pesan: ${message}
    </div>
  `;

  contactForm.reset();
});
