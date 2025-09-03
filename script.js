// سنة الفوتر
document.getElementById("year").textContent = new Date().getFullYear();

// Scroll smooth
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener("click", e => {
    const id = a.getAttribute("href");
    if (!id || id === "#") return;
    e.preventDefault();
    document.querySelector(id).scrollIntoView({ behavior: "smooth" });
    nav.classList.remove("open");
  });
});

// Nav toggle
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
navToggle.addEventListener("click", () => nav.classList.toggle("open"));

// Back to top
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.style.display = window.scrollY > 250 ? "grid" : "none";
});
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxClose = document.querySelector(".lightbox-close");
document.querySelectorAll(".menu-img").forEach(img => {
  img.addEventListener("click", () => {
    lightboxImg.src = img.src;
    lightbox.style.display = "flex";
    lightbox.setAttribute("aria-hidden", "false");
  });
});
function closeLightbox() {
  lightbox.style.display = "none";
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImg.src = "";
}
lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });

// Reveal on scroll
const reveals = document.querySelectorAll(".reveal");
const io = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
reveals.forEach(el => io.observe(el));

// Ripple + Sound
const clickSound = document.getElementById("clickSound");
document.querySelectorAll("a, button").forEach(btn => {
  btn.style.position = "relative";
  btn.style.overflow = "hidden";
  btn.addEventListener("click", function(e) {
    const circle = document.createElement("span");
    circle.classList.add("ripple");
    const rect = this.getBoundingClientRect();
    circle.style.width = circle.style.height = Math.max(rect.width, rect.height) + "px";
    circle.style.left = e.clientX - rect.left - rect.width/2 + "px";
    circle.style.top = e.clientY - rect.top - rect.height/2 + "px";
    this.appendChild(circle);
    setTimeout(() => circle.remove(), 600);
    clickSound.currentTime = 0; clickSound.play();
  });
});

// Hero typing
const title = document.getElementById("hero-title");
const words = title.textContent.trim().split(" ");
title.textContent = "";
words.forEach((word, i) => {
  const span = document.createElement("span");
  span.textContent = word + " ";
  span.style.animationDelay = (i * 0.4) + "s";
  title.appendChild(span);
});