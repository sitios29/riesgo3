document.addEventListener('DOMContentLoaded', () => {

    // 1. Navegación por Secciones Ocultas/Visibles
    const navLinks = document.querySelectorAll('.sidebar-nav .nav-link');
    const sections = document.querySelectorAll('.wiki-section');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            const targetSectionId = link.getAttribute('data-target');

            // Cambiar la pestaña activa en la navegación lateral
            navLinks.forEach(nav => nav.classList.remove('active'));
            link.classList.add('active');

            // Ocultar todas y mostrar únicamente la sección deseada
            sections.forEach(section => {
                section.classList.remove('active');
                if (section.id === targetSectionId) {
                    section.classList.add('active');
                }
            });

            // Scroll suave hacia la parte superior del contenido
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    // 2. Control de Pestañas Interactivas en la Sección "Variables"
    const varButtons = document.querySelectorAll('.var-btn');
    const varCards = document.querySelectorAll('.var-card');

    varButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.getAttribute('data-target');

            varButtons.forEach(btn => btn.classList.remove('active'));
            varCards.forEach(card => card.classList.remove('active'));

            button.classList.add('active');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // 3. Fallback de Imágenes por si alguna ruta tiene problemas en el servidor
    const images = document.querySelectorAll('.image-box img');
    images.forEach(img => {
        img.addEventListener('error', () => {
            console.warn(`No se pudo cargar la imagen en: ${img.src}`);
        });
    });

});