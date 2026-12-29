
const API_URL = "saddsdsa"; // Your Google Apps Script URL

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
    const email = document.getElementById("studentEmail").value.trim();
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
        email: email,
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
            statusBox.textContent =
                result.message ||
                "Thank you " + name +
                "! Your " + course +
                " enquiry has been submitted successfully.";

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
            "Could not confirm submission. Check the Google Sheet before retrying. Error: " +
            error.message;

        clearStatusMessage();

    } finally {

        btnAdmSubmit.disabled = false;
        btnAdmSubmit.textContent = "Submit Enquiry";

    }

});
