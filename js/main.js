// Navbar scroll efekti
const navbar = document.getElementById("mainNavbar");
const backToTopBtn = document.getElementById("backToTop");

function handleScroll() {
  const scrollY = window.scrollY || window.pageYOffset;

  if (scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  if (scrollY > 400) {
    backToTopBtn.classList.add("show");
  } else {
    backToTopBtn.classList.remove("show");
  }
}

window.addEventListener("scroll", handleScroll);
document.addEventListener("DOMContentLoaded", handleScroll);

// Yumuşak scroll
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");
    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();
    const yOffset = -70;
    const rect = target.getBoundingClientRect();
    const y = rect.top + window.pageYOffset + yOffset;

    window.scrollTo({
      top: y,
      behavior: "smooth",
    });
  });
});

// Back to top
backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Yıl bilgisi
document.getElementById("year").textContent = new Date().getFullYear();

// İletişim formu (ön uçta basit doğrulama simülasyonu)
const contactForm = document.getElementById("contactForm");
const contactAlert = document.getElementById("contactAlert");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const requiredFields = ["name", "email", "phone", "serviceType"];
  let isValid = true;

  requiredFields.forEach((id) => {
    const el = document.getElementById(id);
    if (!el.value.trim()) {
      el.classList.add("is-invalid");
      isValid = false;
    } else {
      el.classList.remove("is-invalid");
    }
  });

  if (!isValid) {
    contactAlert.textContent = "Lütfen zorunlu alanları doldurun.";
    contactAlert.className = "alert alert-danger mt-3 py-2 px-3 small";
    contactAlert.classList.remove("d-none");
    return;
  }

  contactAlert.textContent =
    "Talebiniz başarıyla alındı. En kısa sürede sizinle iletişime geçeceğiz.";
  contactAlert.className = "alert alert-success mt-3 py-2 px-3 small";
  contactAlert.classList.remove("d-none");

  // Gerçek projede burada form verileri sunucuya gönderilir.
  contactForm.reset();
});

