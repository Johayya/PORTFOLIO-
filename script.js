// Theme toggle + remember
const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;

// Load saved theme (default light)
const savedTheme = localStorage.getItem("theme") || "light";
root.setAttribute("data-theme", savedTheme);
themeToggle.textContent = savedTheme === "dark" ? "🌙" : "🌞";

// Toggle handler
themeToggle.addEventListener("click", () => {
  const current = root.getAttribute("data-theme") || "light";
  const next = current === "light" ? "dark" : "light";
  root.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
  themeToggle.textContent = next === "dark" ? "🌙" : "🌞";
});

// Modal logic
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");

// open modal for each project card
document.addEventListener("click", (e) => {
  if (e.target.matches(".open-btn")) {
    const card = e.target.closest(".card");
    if (!card) return;
    const title = card.dataset.title || "";
    const desc = card.dataset.desc || "";
    let imgs = [];
    try {
      imgs = JSON.parse(card.dataset.imgs || "[]");
    } catch {
      imgs = [];
    }

    // Build modal content
    let html = `<h2>${title}</h2><p>${desc}</p>`;
    if (imgs.length) {
      imgs.forEach(src => {
        // small guard: only add if src is non-empty
        if (src && src.trim()) {
          html += `<img src="${src}" alt="${title} image" loading="lazy">`;
        }
      });
    } else {
      html += `<p>No preview images available.</p>`;
    }

    modalBody.innerHTML = html;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }
});

// close modal
closeModal.addEventListener("click", () => {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  modalBody.innerHTML = "";
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    modalBody.innerHTML = "";
  }
});

// Contact form (Formspree)
const form = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");
if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    formMsg.textContent = "⏳ Sending...";
    try {
      const res = await fetch(form.action, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (res.ok) {
        formMsg.textContent = "✅ Message sent successfully!";
        form.reset();
      } else {
        formMsg.textContent = "❌ Error sending message.";
      }
    } catch {
      formMsg.textContent = "⚠️ Network error.";
    }
  });
}

// Scroll animation (intersection observer)
const animateElems = document.querySelectorAll("[data-animate]");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.15 });

animateElems.forEach(el => observer.observe(el));
