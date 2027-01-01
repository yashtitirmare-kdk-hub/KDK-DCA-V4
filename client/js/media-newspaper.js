
/* ==============================================
   NEWSPAPER MEDIA COVERAGE SLIDER
============================================== */

(() => {

    "use strict";


    /* ==========================================
       NEWSPAPER IMAGE DATA

       Replace these paths with actual
       newspaper clipping images.
    ========================================== */

    const newspaperImages = [

        {
            image: "./assets/extracted-slides/events/mediaCoverage/mediaCoverage-7.jpg",
            title: "Department Media Coverage"
        },
        {
            image: "./assets/extracted-slides/events/mediaCoverage/mediaCoverage-8.jpg",
            title: "Student Achievement"
        },
        {
            image: "./assets/extracted-slides/events/mediaCoverage/mediaCoverage-9.jpg",
            title: "Institutional News"
        },
        {
            image: "./assets/extracted-slides/events/mediaCoverage/mediaCoverage-10.jpg",
            title: "Newspaper Recognition"
        },
        {
            image: "./assets/extracted-slides/events/mediaCoverage/mediaCoverage-11.jpg",
            title: "Student Success Story"
        },
        {
            image: "./assets/extracted-slides/events/mediaCoverage/mediaCoverage-12.jpg",
            title: "Academic Activities"
        },
        {
            image: "./assets/extracted-slides/events/mediaCoverage/mediaCoverage-13.jpg",
            title: "Department Achievement"
        },
        {
            image: "./assets/extracted-slides/events/mediaCoverage/mediaCoverage-14.jpg",
            title: "Press Coverage"
        },
        {
            image: "./assets/extracted-slides/events/mediaCoverage/mediaCoverage-15.jpg",
            title: "College News"
        },
         {
            image: "./assets/extracted-slides/events/mediaCoverage/mediaCoverage-16.jpg",
            title: "Student Success Story"
        },
         {
            image: "./assets/extracted-slides/events/mediaCoverage/mediaCoverage-17.jpg",
            title: "Student Success Story"
        },
        {
            image: "./assets/extracted-slides/events/mediaCoverage/mediaCoverage-1.jpg",
            title: "Student Recognition"
        },
        {
            image: "./assets/extracted-slides/events/mediaCoverage/mediaCoverage-2.jpg",
            title: "Student Recognition"
        },
        {
            image: "./assets/extracted-slides/events/mediaCoverage/mediaCoverage-3.jpg",
            title: "Student Recognition"
        },
        {
            image: "./assets/extracted-slides/events/mediaCoverage/mediaCoverage-4.jpg",
            title: "Student Recognition"
        },
        {
            image: "./assets/extracted-slides/events/mediaCoverage/mediaCoverage-5.jpg",
            title: "Student Recognition"
        },
        {
            image: "./assets/extracted-slides/events/mediaCoverage/mediaCoverage-6.jpg",
            title: "Student Recognition"
        }

    ];


    /* ==========================================
       GET ELEMENTS
    ========================================== */

    const trackOne =
        document.getElementById("pressTrackOne");

    const trackTwo =
        document.getElementById("pressTrackTwo");

    const lightbox =
        document.getElementById("pressLightbox");

    const largeImage =
        document.getElementById("pressLargeImage");

    const caption =
        document.getElementById("pressImageCaption");

    const closeButton =
        document.getElementById("pressClose");

    const prevButton =
        document.getElementById("pressPrev");

    const nextButton =
        document.getElementById("pressNext");


    if (
        !trackOne ||
        !trackTwo ||
        !lightbox ||
        !largeImage
    ) {
        return;
    }


    /* ==========================================
       IMAGE SELECTION
    ========================================== */

    let currentIndex = 0;

    let activeImages = [];


    /* ==========================================
       CREATE NEWSPAPER CARD
    ========================================== */

    function createPaper(item, index) {

        const paper =
            document.createElement("div");

        paper.className = "press-paper";

        paper.setAttribute("role", "button");

        paper.setAttribute("tabindex", "0");

        paper.setAttribute("aria-label",
            "View " + item.title
        );


        const image =
            document.createElement("img");

        image.src = item.image;

        image.alt = item.title;

        image.loading = "lazy";

        image.decoding = "async";


        image.onerror = function () {

            this.onerror = null;

            this.src =
                "assets/media/media-placeholder.jpg";

        };


        const label =
            document.createElement("div");

        label.className = "press-paper-label";

        label.textContent = item.title;


        paper.appendChild(image);

        paper.appendChild(label);


        paper.addEventListener("click", () => {

            openLightbox(index);

        });


        paper.addEventListener("keydown", event => {

            if (
                event.key === "Enter" ||
                event.key === " "
            ) {

                event.preventDefault();

                openLightbox(index);

            }

        });


        return paper;

    }


    /* ==========================================
       RENDER SLIDER ROW

       Duplicate the complete image set
       for seamless continuous movement.
    ========================================== */

    function renderTrack(track, images, offset = 0) {

        const fragment =
            document.createDocumentFragment();

        const duplicatedImages = [
            ...images,
            ...images
        ];

        duplicatedImages.forEach((item, index) => {

            const originalIndex =
                (index + offset) % images.length;

            const paper =
                createPaper(item, originalIndex);

            fragment.appendChild(paper);

        });

        track.replaceChildren(fragment);

    }


    /* ==========================================
       OPEN LIGHTBOX
    ========================================== */

    function openLightbox(index) {

        if (!newspaperImages.length) return;

        currentIndex =
            (index + newspaperImages.length) %
            newspaperImages.length;

        updateLightbox();

        lightbox.classList.add("active");

        document.body.style.overflow = "hidden";

        closeButton.focus();

    }


    /* ==========================================
       UPDATE LIGHTBOX
    ========================================== */

    function updateLightbox() {

        const item =
            newspaperImages[currentIndex];

        largeImage.src = item.image;

        largeImage.alt = item.title;

        caption.textContent = item.title;

    }


    /* ==========================================
       CLOSE LIGHTBOX
    ========================================== */

    function closeLightbox() {

        lightbox.classList.remove("active");

        document.body.style.overflow = "";

    }


    /* ==========================================
       PREVIOUS IMAGE
    ========================================== */

    function previousImage() {

        currentIndex--;

        if (currentIndex < 0) {

            currentIndex =
                newspaperImages.length - 1;

        }

        updateLightbox();

    }


    /* ==========================================
       NEXT IMAGE
    ========================================== */

    function nextImage() {

        currentIndex++;

        if (
            currentIndex >= newspaperImages.length
        ) {

            currentIndex = 0;

        }

        updateLightbox();

    }


    /* ==========================================
       EVENT LISTENERS
    ========================================== */

    closeButton.addEventListener(
        "click",
        closeLightbox
    );

    prevButton.addEventListener(
        "click",
        previousImage
    );

    nextButton.addEventListener(
        "click",
        nextImage
    );


    lightbox.addEventListener("click", event => {

        if (event.target === lightbox) {

            closeLightbox();

        }

    });


    document.addEventListener("keydown", event => {

        if (!lightbox.classList.contains("active")) {
            return;
        }

        if (event.key === "Escape") {

            closeLightbox();

        }

        if (event.key === "ArrowLeft") {

            previousImage();

        }

        if (event.key === "ArrowRight") {

            nextImage();

        }

    });


    /* ==========================================
       INITIALIZE
    ========================================== */

    function initializeNewspaperWall() {

        if (!newspaperImages.length) return;

        activeImages = newspaperImages;

        renderTrack(trackOne, activeImages, 0);

        renderTrack(
            trackTwo,
            activeImages.slice().reverse(),
            0
        );

    }


    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initializeNewspaperWall,
            { once: true }
        );

    } else {

        initializeNewspaperWall();

    }

})();
