// External JavaScript Document ensuring minimum script compliance requirements.

document.addEventListener("DOMContentLoaded", function () {

    // 1. Live Current Date & Time display handler execution (Requirement 14 / Page 4 Req 7)
    function updateClockTime() {
        const displayTargets = document.querySelectorAll("#dateTimeDisplay");
        displayTargets.forEach(target => {
            if (target) {
                const currentMoment = new Date();
                target.textContent = currentMoment.toLocaleString();
            }
        });
    }
    // Perform update operations immediately and cycle accurately every single second
    updateClockTime();
    setInterval(updateClockTime, 1000);


    // 2. Form submission interceptor to create popup message window (Requirement 10 / Page 4 Req 3)
    const activeContactForm = document.getElementById("contactForm");
    if (activeContactForm) {
        activeContactForm.addEventListener("submit", function (event) {
            event.preventDefault(); // Halt default HTTP submission

            // Standard Native JavaScript confirmation window alert message
            alert("Success! Your message has been safely recorded by our Plant Specialist team. Thank you!");

            activeContactForm.reset(); // Clear all form inputs cleanly
        });
    }


    // 3. Plant Matchmaker Quiz Functional Filtering Logic
    const quizBtn = document.getElementById("quizSubmitBtn");
    if (quizBtn) {
        quizBtn.addEventListener("click", function () {
            const sunlight = document.getElementById("sunlightSelect").value;
            const care = document.getElementById("careSelect").value;
            const pet = document.getElementById("petSelect").value;

            const resultContainer = document.getElementById("quizResult");
            const matchText = document.getElementById("matchText");

            let recommendation = "";

            // Conditional filtering logic rules mapping matches based on criteria matrix
            if (pet === "safe") {
                if (sunlight === "low") {
                    recommendation = "Cast Iron Plant (Thrives beautifully in low light shadows, completely safe for cats and dogs!)";
                } else if (sunlight === "indirect") {
                    recommendation = "Spider Plant or Parlor Palm (Loves vibrant ambient indirect light, completely pet-safe choice!)";
                } else {
                    recommendation = "Ponytail Palm (Soaks up direct solar window rays, highly drought resistant, and safe around pets!)";
                }
            } else {
                // Not pet friendly matching branches
                if (sunlight === "low") {
                    recommendation = "Snake Plant / Sansevieria (Practically indestructible choice for low light spaces, but keep away from pets!)";
                } else if (sunlight === "indirect") {
                    recommendation = "Monstera Deliciosa (Iconic split leaves that flourish in bright indirect spaces!)";
                } else {
                    recommendation = "Aloe Vera or Jade Plant (Thrives beautifully on hot sunny sills, very little care needed!)";
                }
            }

            // Output recommendation text string down to targeted view field
            matchText.textContent = recommendation;
            resultContainer.classList.remove("d-none"); // Reveal hidden framework panel block
        });
    }
});