/* =========================================================
   GERMÁN WEB
   JavaScript principal
   ========================================================= */


/* =========================
   PRELOADER
========================= */

window.addEventListener("load", () => {

    const preloader = document.getElementById("preloader");

    setTimeout(() => {

        preloader.classList.add("hidden");

    }, 700);

});


/* =========================
   HEADER AL HACER SCROLL
========================= */

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});


/* =========================
   MENÚ MÓVIL
========================= */

const menuButton = document.getElementById("menuButton");
const navbar = document.getElementById("navbar");

menuButton.addEventListener("click", () => {

    navbar.classList.toggle("open");

    document.body.classList.toggle("menu-open");

    const icon = menuButton.querySelector("i");

    if (navbar.classList.contains("open")) {

        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");

    } else {

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    }

});


/* Cerrar menú al tocar un enlace */

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("open");

        document.body.classList.remove("menu-open");

        const icon = menuButton.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});


/* =========================
   ANIMACIONES AL HACER SCROLL
========================= */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(

    (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);

revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* =========================
   NAVEGACIÓN ACTIVA
========================= */

const sections = document.querySelectorAll("section[id]");

function updateActiveNavigation() {

    const scrollPosition =
        window.scrollY + 180;

    sections.forEach(section => {

        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute("id");

        if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionTop + sectionHeight
        ) {

            navLinks.forEach(link => {

                link.classList.remove("active");

                if (
                    link.getAttribute("href") ===
                    `#${sectionId}`
                ) {

                    link.classList.add("active");

                }

            });

        }

    });

}

window.addEventListener(
    "scroll",
    updateActiveNavigation
);


/* =========================
   FORMULARIO
========================= */

const quoteForm =
    document.getElementById("quoteForm");

quoteForm.addEventListener("submit", event => {

    event.preventDefault();


    const name =
        document.getElementById("name").value.trim();

    const phone =
        document.getElementById("phone").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const project =
        document.getElementById("project").value;

    const message =
        document.getElementById("message").value.trim();

    const terms =
        document.getElementById("terms").checked;


    /* Validación */

    if (!name || !phone || !email || !project || !message) {

        alert(
            "Por favor completa todos los campos."
        );

        return;

    }


    if (!terms) {

        alert(
            "Debes aceptar recibir información para continuar."
        );

        return;

    }


    /* Botón */

    const button =
        quoteForm.querySelector(".submit-button");

    const originalContent =
        button.innerHTML;

    button.classList.add("loading");

    button.innerHTML = `
        <span>
            <i class="fa-solid fa-spinner fa-spin"></i>
            Preparando WhatsApp...
        </span>
    `;


    /* Crear mensaje */

    const whatsappMessage =
`Hola Germán 👋

Quiero solicitar una cotización para una página web.

👤 Nombre: ${name}

📱 Mi WhatsApp: +57 ${phone}

📧 Correo: ${email}

💻 Proyecto: ${project}

📝 Información del proyecto:
${message}

Quedo atento/a a la cotización. ¡Gracias!`;


    const encodedMessage =
        encodeURIComponent(whatsappMessage);


    const whatsappURL =
        `https://wa.me/573127150624?text=${encodedMessage}`;


    /* Abrir WhatsApp */

    setTimeout(() => {

        window.open(
            whatsappURL,
            "_blank"
        );

        button.classList.remove("loading");

        button.innerHTML = originalContent;

    }, 700);

});


/* =========================
   EFECTO TYPING EN CAMPOS
========================= */

const inputs =
    document.querySelectorAll(
        "input, textarea, select"
    );

inputs.forEach(input => {

    input.addEventListener(
        "focus",
        () => {

            input.parentElement.classList.add(
                "focused"
            );

        }
    );

    input.addEventListener(
        "blur",
        () => {

            input.parentElement.classList.remove(
                "focused"
            );

        }
    );

});


/* =========================
   EFECTO PARALLAX SUAVE HERO
========================= */

const hero =
    document.querySelector(".hero");

const heroVisual =
    document.querySelector(".hero-visual");

if (hero && heroVisual) {

    window.addEventListener(
        "mousemove",
        event => {

            const rect =
                hero.getBoundingClientRect();

            const x =
                event.clientX - rect.left;

            const y =
                event.clientY - rect.top;

            const centerX =
                rect.width / 2;

            const centerY =
                rect.height / 2;

            const moveX =
                (x - centerX) / 70;

            const moveY =
                (y - centerY) / 70;

            heroVisual.style.transform =
                `translate(${moveX}px, ${moveY}px)`;

        }
    );

}


/* =========================
   AÑO AUTOMÁTICO
========================= */

const footerYear =
    document.querySelector(".footer-bottom p");

if (footerYear) {

    const currentYear =
        new Date().getFullYear();

    footerYear.innerHTML =
        `Germán — Diseño Web Profesional © ${currentYear}`;

}


/* =========================
   PREVENIR TELÉFONOS INVÁLIDOS
========================= */

const phoneInput =
    document.getElementById("phone");

if (phoneInput) {

    phoneInput.addEventListener(
        "input",
        () => {

            phoneInput.value =
                phoneInput.value.replace(
                    /[^0-9\s]/g,
                    ""
                );

        }
    );

}


/* =========================
   ANIMACIÓN BOTONES
========================= */

const buttons =
    document.querySelectorAll(
        ".btn, .price-button, .portfolio-button"
    );

buttons.forEach(button => {

    button.addEventListener(
        "mousedown",
        () => {

            button.style.transform =
                "scale(0.97)";

        }
    );

    button.addEventListener(
        "mouseup",
        () => {

            button.style.transform = "";

        }
    );

    button.addEventListener(
        "mouseleave",
        () => {

            button.style.transform = "";

        }
    );

});


/* =========================
   MENSAJE DE CONSOLA
========================= */

console.log(
    "%cGermán Web",
    "font-size: 22px; font-weight: 900; color: #2563eb;"
);

console.log(
    "Página cargada correctamente."
);