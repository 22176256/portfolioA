
const tierOptions = document.querySelectorAll('input[name="tier"]');
const annualCostMessage = document.getElementById("annual-cost-message");

tierOptions.forEach(function(option) {
    option.addEventListener("change", function() {
        let annualCost = 0;

        if (option.value === "pro") {
            annualCost = 144;
        } else if (option.value === "enterprise") {
            annualCost = 588;
        }

        annualCostMessage.textContent = "Annual Membership Cost: $" + annualCost;
    });
});


const password = document.getElementById("password");
const showPassword = document.createElement("input");
showPassword.type = "checkbox";
showPassword.id = "show-password-checkbox";

const showPasswordLabel = document.createElement("label");
showPasswordLabel.htmlFor = "show-password-checkbox";
showPasswordLabel.textContent = "Show Password";

password.insertAdjacentElement("afterend", showPassword);
showPassword.insertAdjacentElement("afterend", showPasswordLabel);

showPassword.addEventListener("change", function() {
    if (showPassword.checked) {
        password.type = "text";
    } else {
        password.type = "password";
    }
});


const comments = document.getElementById("comments");
const charCounter = document.createElement("p");
charCounter.id = "char-counter";
charCounter.textContent = "0 characters";

comments.insertAdjacentElement("afterend", charCounter);

comments.addEventListener("input", function() {
    charCounter.textContent = comments.value.length + " characters";
});


const registrationForm = document.getElementById("registration-form");
const errorContainer = document.getElementById("error-container");

function handleFormSubmit(event) {
    const errors = [];

    const fullname = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const username = document.getElementById("username").value.trim();
    const passwordValue = document.getElementById("password").value;
    const terms = document.getElementById("terms").checked;

    
    
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (fullname.length < 2) {
        errors.push("Full Legal Name must have at least 2 characters.");
    }

    if (!emailPattern.test(email)) {
        errors.push("Please enter a valid email address.");
    }

    if (username.length < 4 || username.length > 20) {
        errors.push("Username must be between 4 and 20 characters.");
    }

    if (passwordValue.length < 8) {
        errors.push("Password must have at least 8 characters.");
    }

    if (!terms) {
        errors.push("You must agree to the Terms of Service.");
    }

    errorContainer.innerHTML = "";

    if (errors.length > 0) {
        event.preventDefault();

        const errorList = document.createElement("ul");

        errors.forEach(function(error) {
            const item = document.createElement("li");
            item.textContent = error;
            errorList.appendChild(item);
        });

        errorContainer.appendChild(errorList);
        errorContainer.scrollIntoView({ behavior: "smooth" });
    }
}

registrationForm.addEventListener("submit", handleFormSubmit);
