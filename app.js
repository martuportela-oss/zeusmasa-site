const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const progress = document.querySelector(".scroll-progress");
const parallax = document.querySelector("[data-parallax]");
const lightbox = document.querySelector("[data-lightbox]");
const lightboxImage = document.querySelector("[data-lightbox-image]");
const lightboxCaption = document.querySelector("[data-lightbox-caption]");
const lightboxClose = document.querySelector("[data-lightbox-close]");
const lightboxPrev = document.querySelector("[data-lightbox-prev]");
const lightboxNext = document.querySelector("[data-lightbox-next]");
const quoteForm = document.querySelector("[data-quote-form]");
const compare = document.querySelector("[data-compare]");
const compareRange = document.querySelector("[data-compare-range]");
const floatingWhatsapp = document.querySelector(".floating-whatsapp");

const getWhatsappGreeting = () => {
  const hour = new Date().getHours();

  if (hour >= 7 && hour <= 12) return "Buenos días";
  if (hour >= 13 && hour <= 19) return "Buenas tardes";
  return "Buenas noches";
};

if (floatingWhatsapp) {
  const message = `${getWhatsappGreeting()}, ZEUS MASA. Quiero consultar por una instalación de seguridad perimetral.`;
  floatingWhatsapp.href = `https://wa.me/5491166118018?text=${encodeURIComponent(message)}`;
  floatingWhatsapp.setAttribute("aria-label", message);
}

const onScroll = () => {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progressWidth = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;

  header.classList.toggle("is-scrolled", scrollTop > 24);
  progress.style.width = `${progressWidth}%`;

  if (parallax) {
    parallax.style.setProperty("--parallax-y", `${scrollTop * 0.12}px`);
  }
};

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

nav.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 },
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const countObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const target = entry.target;
      const finalValue = Number(target.dataset.count);
      const duration = 1100;
      const start = performance.now();

      const tick = (time) => {
        const progressValue = Math.min((time - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progressValue, 3);
        target.textContent = Math.round(finalValue * eased);

        if (progressValue < 1) {
          requestAnimationFrame(tick);
        }
      };

      requestAnimationFrame(tick);
      countObserver.unobserve(target);
    });
  },
  { threshold: 0.7 },
);

document.querySelectorAll("[data-count]").forEach((element) => countObserver.observe(element));

const galleryItems = [...document.querySelectorAll("[data-full]")];
let activeGalleryIndex = 0;

const showGalleryImage = (index) => {
  activeGalleryIndex = (index + galleryItems.length) % galleryItems.length;
  const item = galleryItems[activeGalleryIndex];
  const image = item.querySelector("img");

  lightboxImage.src = item.dataset.full;
  lightboxImage.alt = image.alt;
  lightboxCaption.textContent = `${activeGalleryIndex + 1} / ${galleryItems.length} · ${image.alt}`;
};

galleryItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    showGalleryImage(index);
    lightbox.showModal();
  });
});

if (compare && compareRange) {
  const setComparePosition = () => {
    compare.style.setProperty("--compare-position", `${compareRange.value}%`);
  };

  compareRange.addEventListener("input", setComparePosition);
  setComparePosition();
}

lightboxClose.addEventListener("click", () => {
  lightbox.close();
});

lightboxPrev.addEventListener("click", () => {
  showGalleryImage(activeGalleryIndex - 1);
});

lightboxNext.addEventListener("click", () => {
  showGalleryImage(activeGalleryIndex + 1);
});

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    lightbox.close();
  }
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox.open) {
    lightbox.close();
  }

  if (event.key === "ArrowLeft" && lightbox.open) {
    showGalleryImage(activeGalleryIndex - 1);
  }

  if (event.key === "ArrowRight" && lightbox.open) {
    showGalleryImage(activeGalleryIndex + 1);
  }
});

quoteForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(quoteForm);
  const lines = [
    "Hola ZEUS MASA, quiero pedir un presupuesto.",
    `Nombre: ${data.get("nombre")}`,
    `Zona: ${data.get("zona")}`,
    `Tipo de propiedad: ${data.get("propiedad")}`,
    `Necesito proteger: ${data.get("mensaje") || "A definir"}`,
  ];

  const url = `https://wa.me/5491166118018?text=${encodeURIComponent(lines.join("\n"))}`;
  window.open(url, "_blank", "noopener,noreferrer");
});
