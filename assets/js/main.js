// mobile navigation toggle
const toggleBtn = document.getElementById('nav-toggle');
const mobileMenu = document.getElementById('mobile-menu');
if (toggleBtn && mobileMenu) {
    toggleBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
}

// optional: smooth scrolling for anchor links
const links = document.querySelectorAll('a[href^="#"]');
links.forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        document.querySelector(link.getAttribute('href'))?.scrollIntoView({
            behavior: 'smooth'
        });
    });
});
