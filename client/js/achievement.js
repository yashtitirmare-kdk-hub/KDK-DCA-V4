
document.addEventListener("DOMContentLoaded", function () {

    const achievementElements = document.querySelectorAll(
        ".medal-card, .category-card"
    );

    const achievementObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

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

    achievementElements.forEach((element, index) => {

        element.style.transitionDelay =
            `${(index % 3) * 100}ms`;

        achievementObserver.observe(element);

    });

});
