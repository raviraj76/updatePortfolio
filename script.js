/*===== Toggle icon navbar =====*/
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon && menuIcon.addEventListener('click', () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
});

/*===== Scroll section active link =====*/
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

function handleScroll() {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navLinks.forEach(links => links.classList.remove('active'));
            let activeLink = document.querySelector('header nav a[href*=' + id + ']');
            if (activeLink) activeLink.classList.add('active');
        }
    });

    /*===== Sticky navbar =====*/
    let header = document.querySelector('header');
    if (header) header.classList.toggle('sticky', window.scrollY > 100);

    /*===== Remove toggle and navbar on scroll =====*/
    if (menuIcon) menuIcon.classList.remove('bx-x');
    if (navbar) navbar.classList.remove('active');
}

window.addEventListener('scroll', handleScroll);
window.addEventListener('load', handleScroll);

/*===== Scroll Reveal Animation =====*/
if (typeof ScrollReveal !== 'undefined') {
    ScrollReveal({
        distance: '80px',
        duration: 2000,
        delay: 200
    });

    ScrollReveal().reveal('.home-content, .heading', { origin: 'top' });
    ScrollReveal().reveal('.home-img, .services-container, .portfolio-box, .contact form', { origin: 'bottom' });
    ScrollReveal().reveal('.home-content h1, .about-img', { origin: 'left' });
    ScrollReveal().reveal('.home-content p, .about-content', { origin: 'right' });
}

/*===== Typed JS =====*/
if (typeof Typed !== 'undefined') {
    const typed = new Typed('.multiple-text', {
        strings: ['Frontend Developer', 'Software Developer', 'Engineer'],
        typeSpeed: 100,
        backSpeed: 100,
        backDelay: 1000,
        loop: true
    });
}

/*===== Contact Form Success Message (Added Only This) =====*/
document.querySelector("#contact-form").addEventListener("submit", function () {
    setTimeout(() => {
        alert("Your message has been sent successfully!");
    }, 500);
});

/*===== Smooth scrolling =====*/
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href').slice(1);
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
            e.preventDefault();

            const header = document.querySelector('header');
            const headerOffset = header ? header.offsetHeight : 90;
            const elementPosition = targetEl.getBoundingClientRect().top + window.pageYOffset;
            const offsetPosition = elementPosition - headerOffset + 10;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});
