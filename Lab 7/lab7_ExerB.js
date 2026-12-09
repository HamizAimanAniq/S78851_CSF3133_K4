/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */


// Get the membership form fields and the elements used to display its progress.
const membershipForm = document.getElementById("membership-form");
const nameField = document.getElementById("member-name");
const emailField = document.getElementById("member-email");
const phoneField = document.getElementById("member-phone");
const activityField = document.getElementById("activity");
const progressFill = document.getElementById("progress-fill");
const progressText = document.getElementById("progress-text");
const progressTrack = document.getElementById("progress-track");
const progressMessage = document.getElementById("progress-message");
const formFeedback = document.getElementById("form-feedback");

// Store the four required fields. Each completed field is worth 25 percent.
const requiredFields = [nameField, emailField, phoneField, activityField];

// Count the completed fields and update the progress bar and percentage text.
function updateProgress() {
    const completedFields = requiredFields.filter(function (field) {
        return field.value.trim() !== "";
    }).length;

    const percentage = completedFields * 25;

    progressFill.style.width = percentage + "%";
    progressText.textContent = percentage + "%";
    progressTrack.setAttribute("aria-valuenow", percentage);

    // Display the required message when all four fields contain a value.
    if (percentage === 100) {
        progressMessage.textContent = "Ready to submit!";
    } else {
        progressMessage.textContent = "";
    }
}

// Update the progress when a visitor types, changes a selection or clears a field.
requiredFields.forEach(function (field) {
    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);
});

// Check the required fields before showing a demo submission confirmation.
membershipForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!membershipForm.checkValidity()) {
        membershipForm.reportValidity();
        return;
    }

    formFeedback.textContent = "Thank you! Your membership form is complete. This demo does not send or store your details.";
});

// The coach contact button scrolls visitors down to the membership section.
const contactButton = document.getElementById("contact-button");
contactButton.addEventListener("click", function () {
    document.getElementById("join").scrollIntoView({ behavior: "smooth" });
});



