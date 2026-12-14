// Mobile navigation toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// Floor plan & mood board tab switcher
const tabButtons = document.querySelectorAll(".tab-btn");
const planPanels = document.querySelectorAll(".plan-panel");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => b.classList.remove("active"));
    planPanels.forEach((p) => p.classList.remove("active"));

    btn.classList.add("active");
    document.getElementById(btn.dataset.target).classList.add("active");
  });
});

// Fullscreen Lightbox for gallery & floor plans
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");

function openLightbox(src, caption) {
  lightboxImg.src = src;
  lightboxCaption.textContent = caption || "";
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImg.src = "";
}

document.querySelectorAll(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => {
    const img = item.querySelector("img");
    openLightbox(img.src, item.dataset.caption);
  });
});

document.querySelectorAll(".zoomable-plan").forEach((img) => {
  img.addEventListener("click", () => {
    openLightbox(img.src, img.dataset.caption);
  });
});

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

// Enquiry form handler (opens pre-filled email client)
const enquiryForm = document.getElementById("enquiry-form");
const formFeedback = document.getElementById("form-feedback");

enquiryForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  const subject = encodeURIComponent(`Tatvanam Villas Enquiry — ${name}`);
  const body = encodeURIComponent(
    `Name: ${name}\nPhone/WhatsApp:${phone}\nEmail: ${email}\n\nMessage:\n${message}`
  );

  window.location.href = `mailto:shpiyush1313@gmail.com?subject=${subject}&body=${body}`;
  formFeedback.textContent = "Opening your email app to send your enquiry...";
});
