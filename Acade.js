document.addEventListener("DOMContentLoaded", function() {
    
    const validateForm = (formId) => {
        const form = document.getElementById(formId);
        if (!form) return;

        const requiredInputs = form.querySelectorAll("input[required], select[required], textarea[required]");

        requiredInputs.forEach(input => {
            // Command the user: Stop them if they try to move to the next task without finishing
            input.addEventListener("change", function() {
                validateField(this);
            });

            // If they try to click away (blur) without filling it correctly, force them back
            input.addEventListener("blur", function() {
                if (!validateField(this)) {
                    setTimeout(() => this.focus(), 10); // Commands focus back to the field
                }
            });
        });

        function validateField(field) {
            let value = field.value.trim();
            let isFieldValid = true;
            let errorMessage = "";

            // 1. Check if empty
            if (value === "") {
                isFieldValid = false;
                errorMessage = "This task is mandatory! You cannot leave it empty.";
            } 
            
            // 2. Specific Command for 16-digit ID (National ID / ID Ntaramuka)
            if (field.id === "trId" || field.id === "tId") {
                const idPattern = /^\d{16}$/; // Exactly 16 digits
                if (!idPattern.test(value)) {
                    isFieldValid = false;
                    errorMessage = "COMMAND: ID must be exactly 16 digits! Do not proceed until corrected.";
                }
            }

            // Apply Visual Commands
            if (!isFieldValid) {
                field.style.border = "3px solid red";
                field.style.backgroundColor = "#ffcccc";
                console.warn(errorMessage);
                return false;
            } else {
                field.style.border = "2px solid green";
                field.style.backgroundColor = "#e6fffa";
                return true;
            }
        }

        // Final Submit Guard
        form.addEventListener("submit", function(event) {
            let formIsValid = true;
            requiredInputs.forEach(input => {
                if (!validateField(input)) {
                    formIsValid = false;
                }
            });

            if (!formIsValid) {
                event.preventDefault();
                alert("ACCESS DENIED: You have not completed the tasks correctly. Check the 16-digit ID and empty fields.");
            } else {
                alert("Tasks Completed Successfully!");
            }
        });
    };

    validateForm("trainerForm");
    validateForm("traineeForm");
});