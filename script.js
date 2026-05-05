const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value;

  formMessage.textContent = `Gracias, ${name}. Tu consulta fue enviada correctamente.`;
  contactForm.reset();
});