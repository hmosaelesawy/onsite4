document.addEventListener("DOMContentLoaded", () => {
    const html = document.documentElement;

    // ===== Dark/Light Mode =====
    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = themeToggle.querySelector(".icon");

    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    let currentTheme = localStorage.getItem("theme") || (prefersDark ? "dark" : "light");

    const applyTheme = (theme) => {
        if (theme === "dark") html.classList.add("dark");
        else html.classList.remove("dark");
        themeIcon.textContent = theme === "dark" ? "🌙" : "☀️";
    };
    applyTheme(currentTheme);   

    themeToggle.addEventListener("click", () => {
        currentTheme = html.classList.contains("dark") ? "light" : "dark";
        applyTheme(currentTheme);
        localStorage.setItem("theme", currentTheme);
    });

    // ===== Mobile Menu Toggle =====
    const menuToggle = document.getElementById("menuToggle");
    const mobileNav = document.getElementById("mobileNav");

    menuToggle.addEventListener("click", () => {
        mobileNav.classList.toggle("hidden");
        const isOpen = !mobileNav.classList.contains("hidden");
        menuToggle.setAttribute("aria-expanded", isOpen);
        mobileNav.setAttribute("aria-hidden", !isOpen);
    });

    // ===== Promo Banner =====
    const promoBanner = document.getElementById("promoBanner");
    const promoClose = document.getElementById("promoClose");

    if (!localStorage.getItem("promoDismissed")) promoBanner.classList.remove("hidden");

    promoClose.addEventListener("click", () => {
        promoBanner.classList.add("hidden");
        localStorage.setItem("promoDismissed", "true");
    });

    // ===== Hero Modal =====
    const heroBadge = document.getElementById("heroBadge");
    const heroModal = document.getElementById("heroModal");
    const heroModalClose = document.getElementById("heroModalClose");

    heroBadge.addEventListener("click", () => heroModal.classList.remove("hidden"));
    heroModalClose.addEventListener("click", () => heroModal.classList.add("hidden"));
    heroModal.addEventListener("click", (e) => {
        if (e.target === heroModal) heroModal.classList.add("hidden");
    });

    // ===== Contact Form =====
    const contactForm = document.getElementById("contactForm");
    const contactStatus = document.getElementById("contactStatus");

    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        contactStatus.textContent = "Message sent successfully!";
        contactStatus.classList.remove("hidden");
    });
});
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const status = document.getElementById('contactStatus');
  const submitBtn = document.getElementById('contactSubmit');

  const fields = {
    firstName: form.firstName,
    lastName: form.lastName,
    email: form.email,
    phone: form.phone,
    subject: form.subject,
    message: form.message
  };

  const showError = (input, message) => {
    input.classList.remove('border-gray-300', 'dark:border-gray-700');
    input.classList.add('border-red-500', 'focus:ring-red-300');
    status.classList.remove('hidden', 'text-green-600');
    status.classList.add('text-red-600');
    status.textContent = message;
  };

  const clearError = (input) => {
    input.classList.remove('border-red-500', 'focus:ring-red-300');
    input.classList.add('border-gray-300', 'dark:border-gray-700');
  };

  const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const isValidPhone = (phone) =>
    /^[0-9+\-\s]{8,15}$/.test(phone);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    let valid = true;
    status.classList.add('hidden');

    // First name
    if (fields.firstName.value.trim().length < 2) {
      showError(fields.firstName, 'First name must be at least 2 characters.');
      valid = false;
    } else clearError(fields.firstName);

    // Last name
    if (fields.lastName.value.trim().length < 2) {
      showError(fields.lastName, 'Last name must be at least 2 characters.');
      valid = false;
    } else clearError(fields.lastName);

    // Email
    if (!isValidEmail(fields.email.value.trim())) {
      showError(fields.email, 'Please enter a valid email address.');
      valid = false;
    } else clearError(fields.email);

    // Phone
    if (!isValidPhone(fields.phone.value.trim())) {
      showError(fields.phone, 'Please enter a valid phone number.');
      valid = false;
    } else clearError(fields.phone);

    // Subject
    if (fields.subject.value.trim().length < 3) {
      showError(fields.subject, 'Subject must be at least 3 characters.');
      valid = false;
    } else clearError(fields.subject);

    // Message
    if (fields.message.value.trim().length < 10) {
      showError(fields.message, 'Message must be at least 10 characters.');
      valid = false;
    } else clearError(fields.message);

    if (!valid) return;

    // ✅ All validation passed
    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Sending...';

    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: fields.firstName.value.trim(),
          lastName: fields.lastName.value.trim(),
          email: fields.email.value.trim(),
          phone: fields.phone.value.trim(),
          subject: fields.subject.value.trim(),
          message: fields.message.value.trim()
        })
      });

      status.classList.remove('hidden', 'text-red-600');
      status.classList.add('text-green-600');
      status.textContent = 'Message sent successfully!';
      form.reset();
    } catch {
      status.classList.remove('hidden', 'text-green-600');
      status.classList.add('text-red-600');
      status.textContent = 'Something went wrong. Please try again.';
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = 'SEND MESSAGE <i class="fas fa-paper-plane ml-2"></i>';
    }
  });
}

document.addEventListener('DOMContentLoaded', initContactForm);

