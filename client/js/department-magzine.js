// Scroll reveal animation
const cards1 = document.querySelectorAll('.mag-card');

const observer1 = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer1.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

cards1.forEach((card, index) => {
    card.style.transitionDelay = `${index * 100}ms`;
    observer1.observe(card);
});