
document.addEventListener("DOMContentLoaded", function () {

    const animatedElements = document.querySelectorAll(
        "#mca-topper .topper-heading, " +
        "#mca-topper .topper-card, " +
        "#rank-holders .topper-heading, " +
        "#rank-holders .rank-card"
    );

    // Show everything if IntersectionObserver is unavailable
    if (!("IntersectionObserver" in window)) {
        animatedElements.forEach(element => {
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
            threshold: 0.05
        }
    );

    animatedElements.forEach((element, index) => {

        if (element.classList.contains("rank-card")) {
            element.style.transitionDelay =
                `${(index % 3) * 120}ms`;
        }

        observer.observe(element);

    });

});
