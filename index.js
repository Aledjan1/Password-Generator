const passwordOutput = document.querySelector("#password-output");
const copyBtn = document.querySelector("#copy-btn");
const lengthValue = document.querySelector("#length-value");
const passwordLength = document.querySelector("#password-length");
const uppercase = document.querySelector("#uppercase");
const lowercase = document.querySelector("#lowercase");
const numbers = document.querySelector("#numbers");
const symbols = document.querySelector("#symbols");
const errorMessage = document.querySelector("#error-message");
const generateBtn = document.querySelector("#generate-btn");
const copyMessage = document.querySelector("#copy-message");

passwordLength.addEventListener("input", function () {
  lengthValue.textContent = passwordLength.value;
  passwordOutput.textContent = "Your password";
  copyMessage.textContent = "";
  errorMessage.textContent = "";
});

generateBtn.addEventListener("click", function () {
  const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lowerChars = "abcdefghijklmnopqrstuvwxyz";
  const numberChars = "0123456789";
  const specialChars = "!@#$%&*?";
  let availableChars = "";

  if (uppercase.checked === true) {
    availableChars += upperChars;
  }
  if (lowercase.checked === true) {
    availableChars += lowerChars;
  }
  if (numbers.checked === true) {
    availableChars += numberChars;
  }
  if (symbols.checked === true) {
    availableChars += specialChars;
  }

  if (availableChars === "") {
    errorMessage.textContent = "Please select at least one character type.";
    return;
  } else {
    errorMessage.textContent = "";
  }

  const lengthPass = Number(passwordLength.value);
  let password = "";
  do {
    const randomIndex = Math.floor(Math.random() * availableChars.length);
    password += availableChars[randomIndex];
  } while (password.length < lengthPass);
  passwordOutput.textContent = password;
  copyMessage.textContent = "";
});

copyBtn.addEventListener("click", function () {
  const passGener = passwordOutput.textContent;
  if (passGener !== "Your password" && passGener !== "") {
    navigator.clipboard.writeText(passGener).then(function () {
      copyMessage.textContent = "Password copied!";
      copyMessage.classList.remove("error");
    });
  } else {
    copyMessage.textContent = "Please generate a password first.";
    copyMessage.classList.add("error");
  }
});
