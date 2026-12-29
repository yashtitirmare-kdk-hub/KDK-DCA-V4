// Course Information

const courses = {

    MCA: {
        title: "Master of Computer Applications (MCA)",
        duration: "2 Years",
        semesters: "4 Semesters",
        intake: "260 Students",
        eligibility: "Any Undergraduate Degree"
    },

    BCA: {
        title: "Bachelor of Computer Applications (BCA)",
        duration: "3 Years",
        semesters: "6 Semesters",
        intake: "220 Students",
        eligibility: "10+2 (Higher Secondary)"
    },

    BBA: {
        title: "Bachelor of Business Administration (BBA)",
        duration: "3 Years",
        semesters: "6 Semesters",
        intake: "60 Students",
        eligibility: "10+2 (Higher Secondary)"
    }

};

// Display Course Details

function showCourse(course, event) {

    event.preventDefault();

    const data = courses[course];

    if (!data) return;

    document.getElementById("courseTitle").innerText =
        data.title;

    document.getElementById("duration").innerText =
        data.duration;

    document.getElementById("semesters").innerText =
        data.semesters;

    document.getElementById("intake").innerText =
        data.intake;

    document.getElementById("eligibility").innerText =
        data.eligibility;

    document.getElementById("courseDetails")
        .classList.add("show");

    document.getElementById("courseDetails")
        .scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
}
// Close Details

function closeDetails() {

    document.getElementById("courseDetails")
        .classList.remove("show");

    document.querySelectorAll(".course-card")
        .forEach(card => card.classList.remove("active"));
}
