
// ==========================================
// KDK COLLEGE of Enginneering, Nagpur - MAIN JAVASCRIPT
// ==========================================


// 1. REGISTER GSAP PLUGINS

if (typeof gsap !== "undefined") {

  gsap.registerPlugin(
    ScrollTrigger,
    MotionPathPlugin
  );

  // ENTRANCE ANIMATION

  const heroTimeline = gsap.timeline();

  heroTimeline
    .from(".achievement-tag", {
      opacity: 0,
      y: 25,
      duration: 0.7
    })
    .from(".hero-topline", {
      opacity: 0,
      y: 20,
      duration: 0.6
    })
    .from(".hero h1", {
      opacity: 0,
      y: 50,
      duration: 1
    })
    .from(".hero-description", {
      opacity: 0,
      y: 20,
      duration: 0.6
    })
    .from(".hero-buttons", {
      opacity: 0,
      y: 20,
      duration: 0.6
    });

  // DIGITAL ARTWORK

  gsap.from(".hero-visual", {
    opacity: 0,
    scale: 0.7,
    duration: 1.5,
    ease: "power3.out"
  });

  // DIGITAL NETWORK NODES

  gsap.to(".network-nodes circle", {
    opacity: 0.3,
    stagger: 0.2,
    repeat: -1,
    yoyo: true,
    duration: 1.5
  });

  // BACKGROUND PARALLAX

  gsap.to(".hero-background", {
    yPercent: 25,
    ease: "none",

    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: 1
    }
  });

  // ARTWORK PARALLAX

  gsap.to(".hero-visual", {
    y: -120,
    scale: 1.08,
    ease: "none",

    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: 1.5
    }
  });

  // ABOUT SECTION ANIMATION

  gsap.from(".about-image", {
    opacity: 0,
    x: -80,
    duration: 1,

    scrollTrigger: {
      trigger: ".about",
      start: "top 75%"
    }
  });

  gsap.from(".about-content", {
    opacity: 0,
    x: 80,
    duration: 1,

    scrollTrigger: {
      trigger: ".about",
      start: "top 75%"
    }
  });

  // COURSE CARD ANIMATION

  gsap.from(".course-card", {
    opacity: 0,
    y: 70,
    stagger: 0.2,
    duration: 0.8,

    scrollTrigger: {
      trigger: ".course-grid",
      start: "top 80%"
    }
  });

  // CAMPUS PARALLAX

  gsap.from(".campus-content", {
    opacity: 0,
    y: 60,
    duration: 1,

    scrollTrigger: {
      trigger: ".campus",
      start: "top 75%"
    }
  });

  // ADMISSION SECTION ANIMATION

  gsap.from(".form-card", {
    opacity: 0,
    x: 70,
    duration: 1,

    scrollTrigger: {
      trigger: ".admission-section",
      start: "top 75%"
    }
  });

  // NAVBAR SCROLL EFFECT

  ScrollTrigger.create({
    trigger: ".hero",
    start: "top top",
    end: "bottom top",

    onUpdate: (self) => {
      document
        .querySelector(".navbar")
        .classList.toggle("scrolled", self.progress > 0.1);
    }
  });

}


// 2. MOUSE PARALLAX

const hero = document.querySelector(".hero");
const heroVisual = document.querySelector(".hero-visual");

if (hero && heroVisual && window.matchMedia(
  "(hover: hover) and (pointer: fine)"
).matches) {

  hero.addEventListener("mousemove", (event) => {

    const x =
      (event.clientX / window.innerWidth - 0.5) * 25;

    const y =
      (event.clientY / window.innerHeight - 0.5) * 25;

    if (typeof gsap !== "undefined") {

      gsap.to(heroVisual, {
        x: x,
        duration: 0.7,
        ease: "power2.out",
        overwrite: "auto"
      });

    }

  });

}


// 3. MOBILE NAVIGATION

const menuToggle =
  document.getElementById("menuToggle");

const navLinks =
  document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {

  const isOpen =
    navLinks.classList.toggle("active");

  menuToggle.textContent =
    isOpen ? "✕" : "☰";

  menuToggle.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

});

document.querySelectorAll(".nav-links a").forEach(link => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("active");

    menuToggle.textContent = "☰";

    menuToggle.setAttribute("aria-expanded", "false");

  });

});


// 4. ADMISSION FORM VALIDATION

// const admissionForm =
//   document.getElementById("admissionForm");

// const formMessage =
//   document.getElementById("formMessage");

// admissionForm.addEventListener("submit", (event) => {

//   event.preventDefault();

//   formMessage.className = "";
//   formMessage.textContent = "";

//   if (!admissionForm.checkValidity()) {

//     admissionForm.reportValidity();

//     return;

//   }

//   const studentName =
//     document.getElementById("studentName").value.trim();

//   const studentEmail =
//     document.getElementById("studentEmail").value.trim();

//   const studentWhatsApp =
//     document.getElementById("studentWhatsApp").value.trim();

//   const selectedCourse =
//     document.getElementById("course").value;

//   if (!/^[0-9]{10}$/.test(studentWhatsApp)) {

//     formMessage.className = "error";

//     formMessage.textContent =
//       "Please enter a valid 10-digit WhatsApp number.";

//     return;

//   }

//   // DEMONSTRATION ONLY:
//   // No details are transmitted to a server yet.

//   console.log("Admission enquiry preview:", {
//     name: studentName,
//     email: studentEmail,
//     whatsapp: studentWhatsApp,
//     course: selectedCourse
//   });

//   formMessage.className = "success";

//   formMessage.textContent =
//     "Thank you, " + studentName +
//     "! Your " + selectedCourse +
//     " enquiry has been validated. This is a demo form; " +
//     "your details have not yet been sent to the college.";

//   admissionForm.reset();

// });


const API_URL = "https://script.google.com/macros/s/AKfycbwBrRnieh6iZcvkmmr10n0yREm-zBlmqntOzbYZGQK-aypwFXMTOi-VaSvziesxF61o/exec"; 

const form = document.getElementById("admissionForm");
const statusBox = document.getElementById("formMessage");
const btnAdmSubmit = document.getElementById("admissionSubmitBtn");

let messageTimer;

// Automatically hide success/error messages after 5 seconds
function clearStatusMessage() {
    clearTimeout(messageTimer);

    messageTimer = setTimeout(() => {
        statusBox.textContent = "";
        statusBox.className = "";
    }, 5000);
}

form.addEventListener("submit", async function (event) {

    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
   // const email = document.getElementById("studentEmail").value.trim();
    const whatsapp = document.getElementById("studentWhatsApp").value.trim();
    const course = document.getElementById("course").value;

    // HTML validation
    if (!this.checkValidity()) {
        this.reportValidity();
        return;
    }

    // WhatsApp validation
    if (!/^[0-9]{10}$/.test(whatsapp)) {
        statusBox.className = "error";
        statusBox.textContent =
            "Please enter a valid 10-digit WhatsApp number.";

        clearStatusMessage();
        return;
    }

    const data = {
        name: name,
       // email: email,
        mobile: whatsapp,
        field: course
    };

    btnAdmSubmit.disabled = true;
    btnAdmSubmit.textContent = "Submitting...";

    statusBox.className = "";
    statusBox.textContent = "";
    clearTimeout(messageTimer);

    try {

        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "text/plain;charset=UTF-8"
            },
            body: JSON.stringify(data),
            redirect: "follow"
        });

        if (!response.ok) {
            throw new Error("HTTP " + response.status);
        }

        const result = await response.json();

        if (result.success) {

            statusBox.className = "success";
            // statusBox.textContent =
            //     result.message ||
            //     "Thank you " + name +
            //     "! Your " + course +
            //     " enquiry has been submitted successfully.";

            statusBox.textContent = "Thank you, " + name + "! We have successfully received your enquiry for " 
            + course + ". Our Department of Computer Applications Admission Team will review your information and contact you shortly to guide you through the admission process and provide further details.";

            form.reset();

        } else {

            statusBox.className = "error";
            statusBox.textContent =
                result.message || "Submission failed. Please try again.";

        }

        clearStatusMessage();

    } catch (error) {

        statusBox.className = "error";
        statusBox.textContent =
            "Could not confirm submission. Unexpected error ocurred.Please retry later. Error: " +
            error.message;

        clearStatusMessage();

    } finally {

        btnAdmSubmit.disabled = false;
        btnAdmSubmit.textContent = "Submit Enquiry";

    }

});



// 5. FOOTER YEAR

const footerYear =
  document.querySelector(".footer-bottom");

if (footerYear) {
  footerYear.innerHTML =
    `© 2026 Department of Computer Application, KDK College Of Engineering, Nagpur. All Rights Reserved.<br>
    Designed & Developed by <b> Prof. Tushar Raghorte.<b> `;
}


// 6. PAGE INITIALIZATION

window.addEventListener("load", () => {

  if (typeof ScrollTrigger !== "undefined") {
    ScrollTrigger.refresh();
  }

  console.log(
    "Department Of Computer Application, KDK College of Engineering, Nagpur, Website Initialized Successfully!"
  );

});




// ==================================
// MOBILE DROPDOWN MENU
// ==================================

document.querySelectorAll(".dropdown-trigger")
.forEach(trigger => {

  trigger.addEventListener("click", function(event) {

    if (window.innerWidth <= 700) {

      event.preventDefault();

      const dropdown = this.nextElementSibling;

      const isOpen = dropdown.classList.contains("show");

      // Close other dropdowns
      document.querySelectorAll(".dropdown-menu")
      .forEach(menu => {
        menu.classList.remove("show");
      });

      // Toggle current dropdown
      if (!isOpen) {
        dropdown.classList.add("show");
      }

    }

  });

});

document.querySelectorAll(".dropdown-trigger")
.forEach(trigger => {

  trigger.addEventListener("click", function(event) {

    if (window.innerWidth <= 700) {

      event.preventDefault();

      const dropdown = this.nextElementSibling;
      const parent = this.parentElement;

      const isOpen = dropdown.classList.contains("show");

      document.querySelectorAll(".dropdown-menu")
      .forEach(menu => {
        menu.classList.remove("show");
        menu.parentElement.classList.remove("open");
      });

      if (!isOpen) {
        dropdown.classList.add("show");
        parent.classList.add("open");
      }

    }

  });

});



// =====================================
// WHY KDKCE - SCROLL REVEAL
// =====================================

if (!CSS.supports("animation-timeline: view()")) {

  const whyItems = document.querySelectorAll(".why-item");

  const whyObserver = new IntersectionObserver(
    (entries) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {
          entry.target.classList.add("why-active");
        } else {
          entry.target.classList.remove("why-active");
        }

      });

    },
    {
      threshold: 0.4
    }
  );

  whyItems.forEach(item => {
    whyObserver.observe(item);
  });

}



