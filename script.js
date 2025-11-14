document.addEventListener('DOMContentLoaded', function () {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const homeLink = document.querySelector('.navbar-nav a[href="#home"]');
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -70% 0px',
        threshold: 0.01
    };

    const observer = new IntersectionObserver((entries) => {
        let isAtTop = true;
        entries.forEach(entry => {
            const currentSectionId = entry.target.id;
            const correspondingLink = document.querySelector(`.navbar-nav a[href="#${currentSectionId}"]`);
            if (entry.isIntersecting) {
                if (currentSectionId !== 'home') {
                    isAtTop = false;
                }
                navLinks.forEach(link => {
                    link.classList.remove('active');
                });
                if (correspondingLink) {
                    correspondingLink.classList.add('active');
                }
            }
        });
        if (isAtTop && homeLink) {
            const currentlyActive = document.querySelector('.navbar-nav .nav-link.active');
            if (!currentlyActive || currentlyActive.getAttribute('href') === '#home') {
                navLinks.forEach(link => link.classList.remove('active'));
                homeLink.classList.add('active');
            }
        }
        if (window.scrollY < 200 && homeLink) {
            navLinks.forEach(link => link.classList.remove('active'));
            homeLink.classList.add('active');
        }
    }, observerOptions);
    sections.forEach(section => {
        observer.observe(section);
    });
});
document.addEventListener('DOMContentLoaded', function () {
    const backToTopButton = document.querySelector('.back-to-top');
    if (backToTopButton) {
        const toggleVisibility = () => {
            if (window.scrollY > 300) {
                backToTopButton.classList.add('show');
            } else {
                backToTopButton.classList.remove('show');
            }
        };
        window.addEventListener('scroll', toggleVisibility);
        toggleVisibility();
        backToTopButton.addEventListener('click', (e) => {
            e.preventDefault(); window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});