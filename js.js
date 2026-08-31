document.addEventListener('DOMContentLoaded', () =>{
    
    // ------------------------------------------
    // 1. RASTREO DEL CURSOR PERSONALIZADO (LOGO)
    // ------------------------------------------
    const cursor = document.getElementById('cursor');

    document.addEventListener('mousemove', (e) => {
        // Posiciona el div del cursor en las coordenadas x, y exactas del ratón
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
    });

    // Efecto visual de escala al pasar por elementos interactivos
    const interactiveElements = document.querySelectorAll('a, button, input, textarea, .service-card');
    
    interactiveElements.forEach((element) => {
        element.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
        });
        element.addEventListener('mouseleave', () =>{
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        });
    });

    // ------------------------------------------
    // 2. MENÚ RESPONSIVE
    // ------------------------------------------
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenu) {
        mobileMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // ------------------------------------------
    // 3. ENVÍO DE FORMULARIO DE CONTACTO
    // ------------------------------------------
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.');
            contactForm.reset();
        });
    }
});