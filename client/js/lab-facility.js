const cards = document.querySelectorAll('.facility-card');

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

cards.forEach((card, index) => {
    card.style.transitionDelay = `${(index % 3) * 100}ms`;
    observer.observe(card);
});