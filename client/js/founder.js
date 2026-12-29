
document.addEventListener("DOMContentLoaded", function () {

    const elements = document.querySelectorAll(
        ".message-content, " +
        ".founder-profile, " +
        ".main-image-wrapper, " +
        ".main-content, " +
        ".members-heading, " +
        ".member-card, " +
        ".about-read-more"
    );

    // Staggered animation delays
    document.querySelectorAll(".member-card").forEach(
        (card, index) => {
            card.style.transitionDelay = `${index * 0.2}s`;
        }
    );

    // Add reveal class
    elements.forEach(element => {
        element.classList.add("reveal");
    });

    // Browser support fallback
    if (!("IntersectionObserver" in window)) {

        elements.forEach(element => {
            element.classList.add("show");
        });

        return;
    }

    const observer = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.15,
            rootMargin: "0px 0px -40px 0px"
        }

    );

    elements.forEach(element => {
        observer.observe(element);
    });

});
