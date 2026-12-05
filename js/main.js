/* ============================================================
   AIHRAA site settings — EDIT THESE before going live
   ============================================================ */
const AIHRAA = {
  whatsapp: "919999999999",          // TODO: country code + number, digits only
  email: "info@aihraa.org",          // TODO: official email
};

document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  // WhatsApp links
  document.querySelectorAll("[data-wa]").forEach((a) => {
    const msg = encodeURIComponent("Hello AIHRAA, I would like to know more about the association.");
    a.href = `https://wa.me/${AIHRAA.whatsapp}?text=${msg}`;
    a.target = "_blank";
    a.rel = "noopener";
  });

  // Footer year
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  // Scroll reveal
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("in"));
  }

  // Contact form: no server needed — hands the message to WhatsApp or email
  const form = document.querySelector(".contact-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const d = Object.fromEntries(new FormData(form));
      const text =
        `New enquiry via AIHRAA website\n\n` +
        `Name: ${d.name}\nAgency: ${d.agency || "-"}\nRA Licence No.: ${d.licence || "-"}\n` +
        `Phone: ${d.phone}\nEmail: ${d.email || "-"}\nSubject: ${d.subject}\n\n${d.message}`;
      const via = e.submitter && e.submitter.value === "email" ? "email" : "whatsapp";
      const url = via === "email"
        ? `mailto:${AIHRAA.email}?subject=${encodeURIComponent("AIHRAA Enquiry: " + d.subject)}&body=${encodeURIComponent(text)}`
        : `https://wa.me/${AIHRAA.whatsapp}?text=${encodeURIComponent(text)}`;
      window.open(url, "_blank", "noopener");
      const status = form.querySelector(".form-status");
      status.textContent = via === "email"
        ? "Your email app has been opened with the message ready to send."
        : "WhatsApp has been opened with your message ready to send.";
      status.classList.add("show");
    });
  }
});
