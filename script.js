// ---------------- Scroll Reveal Animation ----------------
const faders = document.querySelectorAll('.fade-in');
const appearOptions = { threshold: 0.2 };

const appearOnScroll = new IntersectionObserver(function(entries, observer) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    entry.target.classList.add('show');

    // Animate skill bars
    entry.target.querySelectorAll('.progress div').forEach(bar => {
      bar.style.width = bar.dataset.width;
    });

    observer.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => appearOnScroll.observe(fader));

// ---------------- Contact Form ----------------
const form = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function(e) {
  e.preventDefault();
  successMessage.textContent = "Message sent successfully!";
  form.reset();

  setTimeout(() => {
    successMessage.textContent = "";
  }, 3000);
});

// ---------------- Modal Gallery ----------------
const modal = document.getElementById("imageModal");
const closeBtn = document.querySelector(".close");
const galleryImg = document.querySelector(".modal-content img");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

// All clickable buttons and thumbnails
const openButtons = document.querySelectorAll(".open-modal-btn, .project-img");

let images = [];
let currentIndex = 0;

// Open modal
openButtons.forEach(el => {
  el.addEventListener("click", () => {
    images = el.dataset.images ? el.dataset.images.split(",") : [el.src];
    currentIndex = 0;
    galleryImg.src = images[currentIndex].trim();
    modal.classList.add("show");
  });
});

// Close modal
closeBtn.addEventListener("click", () => modal.classList.remove("show"));

// Navigate images
prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  galleryImg.src = images[currentIndex].trim();
});

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % images.length;
  galleryImg.src = images[currentIndex].trim();
});

// Close modal when clicking outside the image
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.remove("show");
});