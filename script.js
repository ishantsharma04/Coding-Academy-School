const header = document.getElementById("siteHeader");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navigationItems = document.querySelectorAll(".nav-links a");
const welcomeBtn = document.getElementById("welcomeBtn");
const welcomeModal = document.getElementById("welcomeModal");
const closeModalButtons = document.querySelectorAll("[data-close-modal]");
const revealElements = document.querySelectorAll(".reveal");
const counters = document.querySelectorAll(".counter");
const contactForm = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");

function updateHeader() {
    header.classList.toggle("scrolled", window.scrollY > 20);
}

function closeMenu() {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
}

function openModal() {
    welcomeModal.classList.add("active");
    welcomeModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function closeModal() {
    welcomeModal.classList.remove("active");
    welcomeModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

function setFieldError(fieldId, message) {
    const input = document.getElementById(fieldId);
    const field = input.closest(".field");
    const error = document.getElementById(`${fieldId}Error`);

    field.classList.toggle("invalid", Boolean(message));
    error.textContent = message;
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function animateCounter(counter) {
    const target = Number(counter.dataset.target);
    const suffix = counter.dataset.suffix || "";
    const duration = 1800;
    const startTime = performance.now();

    function update(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(easedProgress * target);

        counter.textContent = `${current.toLocaleString()}${suffix}`;

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            counter.textContent = `${target.toLocaleString()}${suffix}`;
        }
    }

    requestAnimationFrame(update);
}

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navigationItems.forEach((link) => {
    link.addEventListener("click", closeMenu);
});

welcomeBtn.addEventListener("click", openModal);

closeModalButtons.forEach((button) => {
    button.addEventListener("click", closeModal);
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && welcomeModal.classList.contains("active")) {
        closeModal();
    }
});

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    let formIsValid = true;

    successMessage.classList.remove("show");
    setFieldError("name", "");
    setFieldError("email", "");
    setFieldError("message", "");

    if (!name) {
        setFieldError("name", "Please enter your name.");
        formIsValid = false;
    }

    if (!email) {
        setFieldError("email", "Please enter your email.");
        formIsValid = false;
    } else if (!isValidEmail(email)) {
        setFieldError("email", "Please enter a valid email address.");
        formIsValid = false;
    }

    if (!message) {
        setFieldError("message", "Please write your message.");
        formIsValid = false;
    }

    if (!formIsValid) {
        return;
    }

    contactForm.reset();
    successMessage.classList.add("show");
});

document.querySelectorAll(".field input, .field textarea").forEach((input) => {
    input.addEventListener("input", () => {
        if (input.closest(".field").classList.contains("invalid")) {
            setFieldError(input.id, "");
        }
    });
});

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.18 });

revealElements.forEach((element) => revealObserver.observe(element));

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
            entry.target.dataset.animated = "true";
            animateCounter(entry.target);
        }
    });
}, { threshold: 0.5 });

counters.forEach((counter) => counterObserver.observe(counter));

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) {
            return;
        }

        navigationItems.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
    });
}, { rootMargin: "-45% 0px -50% 0px" });

document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));

window.addEventListener("scroll", updateHeader);
updateHeader();
