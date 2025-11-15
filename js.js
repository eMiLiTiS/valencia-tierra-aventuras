// Traducciones
const translations = {
  es: {
    menu_services: "Servicios",
    menu_gallery: "Galería",
    menu_contact: "Contacto",
    hero_title: "¡Vive la aventura de tu vida en Valencia!",
    hero_subtitle: "Vías ferratas, barranquismo, kayaking y mucho más.",
    services_title: "Nuestros Servicios",
    service1: "Vías Ferratas",
    service2: "Barranquismo",
    service3: "Kayaking",
    service4: "Circuito Multiaventura",
    gallery_title: "Galería",
    contact_title: "Contacto",
    form_send: "Enviar"
  },
  en: {
    menu_services: "Services",
    menu_gallery: "Gallery",
    menu_contact: "Contact",
    hero_title: "Live the adventure of your life in Valencia!",
    hero_subtitle: "Via ferratas, canyoning, kayaking and much more.",
    services_title: "Our Services",
    service1: "Via Ferratas",
    service2: "Canyoning",
    service3: "Kayaking",
    service4: "Multi-adventure Circuit",
    gallery_title: "Gallery",
    contact_title: "Contact",
    form_send: "Send"
  },
  fr: {
    menu_services: "Services",
    menu_gallery: "Galerie",
    menu_contact: "Contact",
    hero_title: "Vivez l'aventure de votre vie à Valence!",
    hero_subtitle: "Via ferratas, canyoning, kayak et bien plus encore.",
    services_title: "Nos Services",
    service1: "Via Ferratas",
    service2: "Canyoning",
    service3: "Kayak",
    service4: "Parcours Multi-aventure",
    gallery_title: "Galerie",
    contact_title: "Contact",
    form_send: "Envoyer"
  }
};

// Cambiar idioma
document.getElementById("lang-switcher").addEventListener("change", function () {
  const lang = this.value;
  document.querySelectorAll("[data-key]").forEach(el => {
    const key = el.getAttribute("data-key");
    el.textContent = translations[lang][key];
  });
});

// Carrusel
const carouselSlide = document.querySelector(".carousel-slide");
const carouselImages = document.querySelectorAll(".carousel-slide img");
const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");
const dots = document.querySelectorAll(".dot");
// Activar los dots (ir a la imagen seleccionada)
dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    counter = index;
    updateCarousel();
  });
});


let counter = 0;

// Función para actualizar el carrusel
function updateCarousel() {
  const size = carouselImages[0].clientWidth;
  carouselSlide.style.transition = "transform 0.5s ease-in-out";
  carouselSlide.style.transform = `translateX(${-size * counter}px)`;

  dots.forEach(dot => dot.classList.remove("active"));
  dots[counter].classList.add("active");
}

// Botón siguiente
nextBtn.addEventListener("click", () => {
  counter++;
  if (counter >= carouselImages.length) {
    counter = 0;
  }
  updateCarousel();
});

// Botón anterior
prevBtn.addEventListener("click", () => {
  counter--;
  if (counter < 0) {
    counter = carouselImages.length - 1;
  }
  updateCarousel();
});

// Reajustar tamaño al redimensionar la ventana
window.addEventListener("resize", updateCarousel);
updateCarousel(); // Ajusta la primera posición al cargar

// FORMULARIO A WHATSAPP
// FORMULARIO A WHATSAPP MEJORADO
const form = document.getElementById("contactForm");
const popup = document.getElementById("popup");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = form.name.value;
  const email = form.email.value;
  const message = form.message.value;

  const phone = "34679126602";

  const text = 
    `Nuevo mensaje desde la web:%0A%0A` +
    `👤 Nombre: ${name}%0A` +
    `📧 Email: ${email}%0A` +
    `💬 Mensaje: ${message}%0A%0A` +
    `⚡ Gracias por contactar con Valencia Tierra de Aventuras!`;

  // Detectar dispositivo
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  const baseURL = isMobile 
      ? `https://wa.me/${phone}?text=` 
      : `https://web.whatsapp.com/send?phone=${phone}&text=`;

  // Mostrar popup antes de abrir WhatsApp
  popup.style.display = "flex";

  setTimeout(() => {
    window.open(baseURL + text, "_blank");
    popup.style.display = "none";
    form.reset();
  }, 1500);
});

// HEADER TRANSPARENTE AL HACER SCROLL
window.addEventListener("scroll", function() {
  const header = document.querySelector("header");
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// ---- COOKIES ----
const cookieBanner = document.getElementById("cookie-banner");
const acceptCookies = document.getElementById("acceptCookies");

if (!localStorage.getItem("cookiesAccepted")) {
  cookieBanner.style.display = "block";
}

acceptCookies.addEventListener("click", () => {
  localStorage.setItem("cookiesAccepted", "yes");
  cookieBanner.style.display = "none";
});

// ---- MODAL LEGAL ----
const legalModal = document.getElementById("legalModal");
const closeLegal = document.getElementById("closeLegal");

document.getElementById("legalCookies").onclick =
document.getElementById("openCookies").onclick = () => {
  legalModal.style.display = "flex";
};

document.getElementById("legalPrivacidad").onclick = () => {
  legalModal.style.display = "flex";
};

closeLegal.onclick = () => legalModal.style.display = "none";
window.onclick = e => {
  if (e.target === legalModal) legalModal.style.display = "none";
};

// ACCORDION SOBRE NOSOTROS
const accHeader = document.querySelector("#about .accordion-header");
const accContent = document.querySelector("#about .accordion-content");

accHeader.addEventListener("click", () => {
  accHeader.classList.toggle("active");
  accContent.classList.toggle("active");
});

// ACCORDION SOSTENIBILIDAD
const accHeader2 = document.querySelector("#sostenibilidad .accordion-header");
const accContent2 = document.querySelector("#sostenibilidad .accordion-content");

accHeader2.addEventListener("click", () => {
  accHeader2.classList.toggle("active");
  accContent2.classList.toggle("active");
});

// ACCORDION FAQ GLOBAL
const faqHeader = document.querySelector("#faq .accordion-header");
const faqContent = document.querySelector("#faq .accordion-content");

faqHeader.addEventListener("click", () => {
  faqHeader.classList.toggle("active");
  faqContent.classList.toggle("active");
});

// MINI-ACCORDIONS FAQ
const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(q => {
  q.addEventListener("click", () => {
    const answer = q.nextElementSibling;
    q.classList.toggle("active");
    answer.classList.toggle("active");
  });
});
