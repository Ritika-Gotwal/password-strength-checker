const passwordInput = document.getElementById("passwordInput");
const strengthText = document.getElementById("strength-text");

const lengthRequirement = document.getElementById("lengthRequirement");
const uppercaseRequirement = document.getElementById("uppercaseRequirement");
const lowercaseRequirement = document.getElementById("lowercaseRequirement");
const numberRequirement = document.getElementById("numberRequirement");
const specialRequirement = document.getElementById("specialRequirement");

passwordInput.addEventListener(('input'), () => {
    const password = passwordInput.value;

    const hasMinLength = password.length >= 8;
    if (hasMinLength) {
        lengthRequirement.textContent = "✔ At least 8 characters";
    } else {
        lengthRequirement.textContent = "✖ At least 8 characters";
    }

    const hasUpperCase = /[A-Z]/.test(password);
    if (hasUpperCase) {
        uppercaseRequirement.textContent = "✔ Contains uppercase letter";
    } else {
        uppercaseRequirement.textContent = "✖ Contains uppercase letter";
    }

    const hasLowerCase = /[a-z]/.test(password);
    if (hasLowerCase) {
        lowercaseRequirement.textContent = "✔ Contains lowercase letter";
    } else {
        lowercaseRequirement.textContent = "✖ Contains lowercase letter";
    }

    const hasNumber = /\d/.test(password);
    if (hasNumber) {
        numberRequirement.textContent = "✔ Contains a number";
    } else {
        numberRequirement.textContent = "✖ Contains a number";
    }

    const hasSpecialCharacter = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    if (hasSpecialCharacter) {
        specialRequirement.textContent = "✔ Contains special character";
    } else {
        specialRequirement.textContent = "✖ Contains special character";
    }

    const isStrongPassword =
        hasMinLength &&
        hasUpperCase &&
        hasLowerCase &&
        hasNumber &&
        hasSpecialCharacter;

    const isMediumPassword =
        hasMinLength &&
        hasUpperCase &&
        hasLowerCase &&
        hasNumber;

    if (isStrongPassword) {
        strengthText.textContent = "Strength: Strong";
    } else if (isMediumPassword) {
        strengthText.textContent = "Strength: Medium";
    }
    else {
        strengthText.textContent = "Strength: Weak";
    }

})