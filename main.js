document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Simple mobile menu toggle logic could go here
    const hamburger = document.querySelector('.hamburger');
    hamburger.addEventListener('click', () => {
        alert('Mobile menu opening not implemented yet.');
    });
});
