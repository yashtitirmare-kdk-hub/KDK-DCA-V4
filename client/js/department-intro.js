
/* ==========================================================
   KDK COLLEGE - DEPARTMENT JAVASCRIPT
========================================================== */

document.addEventListener("DOMContentLoaded", function () {


    /* ======================================================
       1. SCROLL REVEAL ANIMATION
    ====================================================== */

    const revealElements = document.querySelectorAll(
        ".department-section .reveal"
    );

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    // Show all elements if reduced motion is enabled

    if (
        prefersReducedMotion ||
        !("IntersectionObserver" in window)
    ) {

        revealElements.forEach(function (element) {

            element.classList.add("show");

        });

    } else {

        const revealObserver = new IntersectionObserver(

            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("show");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }

        );


        revealElements.forEach(function (element, index) {

            // Stagger animation for goal cards

            if (element.classList.contains("goal-card")) {

                const cards = Array.from(
                    document.querySelectorAll(".goal-card")
                );

                const cardIndex = cards.indexOf(element);

                element.style.transitionDelay =
                    (cardIndex % 3) * 0.12 + "s";

            } else {

                element.style.transitionDelay = "0s";

            }

            revealObserver.observe(element);

        });

    }



    /* ======================================================
       2. DEPARTMENT GOALS - READ MORE / READ LESS
    ====================================================== */

    const goalButtons = document.querySelectorAll(
        ".goal-toggle"
    );


    goalButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const currentCard = button.closest(".goal-card");

            const isExpanded = currentCard.classList.toggle(
                "active"
            );

            const buttonText = button.querySelector("span");

            // Update button text

            if (isExpanded) {

                button.firstChild.textContent = "Read Less ";

                if (buttonText) {
                    buttonText.textContent = "−";
                }

            } else {

                button.firstChild.textContent = "Read More ";

                if (buttonText) {
                    buttonText.textContent = "+";
                }

            }

            // Update accessibility attribute

            button.setAttribute(
                "aria-expanded",
                String(isExpanded)
            );

        });

    });



    /* ======================================================
       3. VIDEO INITIALIZATION
    ====================================================== */

    const departmentVideo = document.querySelector(
        ".department-section .video-box video"
    );

    if (departmentVideo) {

        departmentVideo.setAttribute(
            "playsinline",
            ""
        );

        departmentVideo.muted = true;

        // Keep the video paused if reduced motion is requested

        if (prefersReducedMotion) {

            departmentVideo.pause();

        }

    }



    /* ======================================================
       4. OPTIONAL: PAUSE VIDEO WHEN OUT OF VIEW
    ====================================================== */

    if (
        departmentVideo &&
        "IntersectionObserver" in window &&
        !prefersReducedMotion
    ) {

        const videoObserver = new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        departmentVideo.play().catch(function () {
                            // Browser may block automatic playback.
                        });

                    } else {

                        departmentVideo.pause();

                    }

                });

            },

            {
                threshold: 0.25
            }

        );

        videoObserver.observe(departmentVideo);

    }


});
