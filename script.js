// Wait until the page is fully loaded
window.addEventListener("DOMContentLoaded", function () {
    const nameInput = document.getElementById("name");
    const ageInput = document.getElementById("age");
    const button = document.querySelector("button");
    const resultPara = document.getElementById("res");

    button.addEventListener("click", function () {
        const name = nameInput.value.trim();
        const age = Number(ageInput.value);

        // Basic validation
        if (name === "" || ageInput.value === "") {
            resultPara.textContent = "Please enter both your name and age.";
            resultPara.style.color = "red";
            return;
        }

        if (age < 0) {
            resultPara.textContent = "Age cannot be negative.";
            resultPara.style.color = "red";
            return;
        }

        // Voting eligibility check
        if (age >= 18) {
            resultPara.textContent = name + ", you are eligible to vote ✅";
            resultPara.style.color = "green";
        } else {
            resultPara.textContent = name + ", you are NOT eligible to vote ❌";
            resultPara.style.color = "red";
        }
    });
});
