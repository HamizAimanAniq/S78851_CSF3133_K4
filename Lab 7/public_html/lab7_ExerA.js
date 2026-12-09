/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */


let slideIndex = 0;

function showSlides() {
    let slides = document.querySelectorAll(".slide");

    if (slides.length === 0) {
        return;
    }

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    slides[slideIndex].style.display = "block";

    slideIndex++;

    if (slideIndex >= slides.length) {
        slideIndex = 0;
    }
}

showSlides();
setInterval(showSlides, 3000);


let progress = 0;

const joinButton = document.getElementById("join");
const resetButton = document.getElementById("reset");
const bar = document.getElementById("bar");
const progressText = document.getElementById("progress-text");
const statusMessage = document.getElementById("status-message");

joinButton.addEventListener("click", function () {
    if (progress < 100) {
        progress += 10;

        bar.style.width = progress + "%";
        progressText.textContent = progress + "%";

        if (progress === 100) {
            statusMessage.textContent = "Registration full!";
            joinButton.disabled = true;
        }
    }
});


resetButton.addEventListener("click", function () {
    progress = 0;

    bar.style.width = "0%";
    progressText.textContent = "0%";
    statusMessage.textContent = "";

    joinButton.disabled = false;
});


const buttons = document.querySelectorAll(".collapsible");

buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        const panel = btn.nextElementSibling;

        panel.hidden = !panel.hidden;
    });
});

