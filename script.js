    const passwordField = document.getElementById("password");
    const lengthSlider = document.getElementById("lengthSlider");
    const lengthValue = document.getElementById("lengthValue");

    const uppercase = document.getElementById("uppercase");
    const lowercase = document.getElementById("lowercase");
    const numbers = document.getElementById("numbers");
    const symbols = document.getElementById("symbols");

    const generateBtn = document.getElementById("generateBtn");
    const copyBtn = document.getElementById("copyBtn");
    const strengthText = document.getElementById("strengthText");

    const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowerChars = "abcdefghijklmnopqrstuvwxyz";
    const numberChars = "0123456789";
    const symbolChars = "!@#$%^&*()_+{}[]<>?/";

    // Update Length
    lengthSlider.addEventListener("input", () => {
      lengthValue.innerText = lengthSlider.value;
    });

    // Generate Password
    function generatePassword() {

      let allChars = "";

      if (uppercase.checked) allChars += upperChars;
      if (lowercase.checked) allChars += lowerChars;
      if (numbers.checked) allChars += numberChars;
      if (symbols.checked) allChars += symbolChars;

      if (allChars === "") {
        alert("Please select at least one option!");
        return;
      }

      let password = "";

      for (let i = 0; i < lengthSlider.value; i++) {
        let randomIndex = Math.floor(Math.random() * allChars.length);
        password += allChars[randomIndex];
      }

      passwordField.value = password;

      checkStrength(password);
    }

    // Password Strength
    function checkStrength(password) {

      let strength = "Weak";

      if (
        password.length >= 12 &&
        uppercase.checked &&
        lowercase.checked &&
        numbers.checked &&
        symbols.checked
      ) {
        strength = "Strong";
      }
      else if (
        password.length >= 8
      ) {
        strength = "Medium";
      }

      strengthText.innerText = strength;
    }

    // Copy Password
    copyBtn.addEventListener("click", () => {

      if(passwordField.value === ""){
        return;
      }

      navigator.clipboard.writeText(passwordField.value);

      copyBtn.innerText = "Copied!";

      setTimeout(() => {
        copyBtn.innerText = "Copy";
      }, 2000);
    });

    generateBtn.addEventListener("click", generatePassword);

    // Generate Default Password
    generatePassword();
