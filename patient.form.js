 /* Place your JavaScript in this file */

//Program name: patient.form.js
//Author: Enrique Delgado
//Date Created: 10/17/26
//Version: 1.1
//Description: Patient Registration Form for whenever a patient visits the clinic.

function setCookie(name, value, days) {
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    const expires = "expires=" + date.toUTCString();
    document.cookie =
        name + "=" + value + ";" +
        expires + ";" +
        "path=/";
}

function getCookie(name) {
    const cookieName = name + "=";
    const decodedCookie = decodeURIComponent(document.cookie);
    const cookies = decodedCookie.split(';');
    for (let cookie of cookies) {
        cookie = cookie.trim();
        if (cookie.indexOf(cookieName) === 0) {
            return cookie.substring(cookieName.length);
        }
    }
    return "";
}
function deleteCookie(name) {
    document.cookie =
        name +
        "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
}



//validate the passwords are the same. 
const password= document.querySelector('input[name="password"]');
const confirmPassword= document.querySelector('input[name="confirmPassword"]');
confirmPassword.addEventListener('input',() =>{
    if (confirmPassword.value !== password.value){
        confirmPassword.style.border="4px solid red";
    }else {
        confirmPassword.style.border ="4px solid green"
    }
    });

const firstNameInput = document.querySelector('input[name="firstName"]');
firstNameInput.addEventListener('input', () => {
    const value = firstNameInput.value.trim();
    const error = document.getElementById("firstNameError");
    const firstNameCheck = document.getElementById("firstNameCheck");

    if (!validateFirstName(value)) {
        error.textContent = "First name must be 2–30 letters.";
        error.style.color = "red";
        firstNameCheck.textContent = "";
    } else {
        error.textContent = "";
     firstNameCheck.textContent = "✅";
     localStorage.setItem(
    "firstName",
    firstNameInput.value
);
    
    }
  updateErrorSummary();
});

const miField = document.querySelector('input[name="middleInitial"]');
miField.addEventListener('input', () => {
    const error = document.getElementById("middleInitialError");
    if (!validateMiddleInitial(miField.value.trim())) {
        error.textContent = "Middle initial must be 1 letter.";
    } else {
        error.textContent = "";
     localStorage.setItem(
    "middleInitial",
    miField.value
);
    }
  updateErrorSummary();
});

const lastNameField = document.querySelector('input[name="lastName"]');
lastNameField.addEventListener('input', () => {
    const error = document.getElementById("lastNameError");
    const lastNameCheck = document.getElementById("lastNameCheck");
    if (!validateLastName(lastNameField.value.trim())) {
        error.textContent = "Last name must be 2–30 letters.";
        lastNameCheck.textContent = "";
    } else {
        error.textContent = "";
        lastNameCheck.textContent = "✅";
       localStorage.setItem(
        "lastName",
        lastNameField.value
    );
    }
  updateErrorSummary();
});

const dobField2 = document.querySelector('input[name="dob"]');
dobField2.addEventListener('change', () => {
    const error = document.getElementById("dobError");
    const dobCheck = document.getElementById("dobCheck");
    if (!validateDOB(dobField2.value)) {
        error.textContent = "Invalid date of birth.";
        dobCheck.textContent = ""
    } else {
        error.textContent = "";
        dobCheck.textContent = "✅";
     localStorage.setItem(
    "dob",
    dobField2.value
);
    }
  updateErrorSummary();
});

const genderField = document.querySelector('select[name="gender"]');
genderField.addEventListener('change', () => {
    const error = document.getElementById("genderError");
    const genderCheck = document.getElementById("genderCheck");
    if (!validateGender(genderField.value)) {
        error.textContent = "Please select a gender.";
        genderCheck.textContent = "";
    } else {
        error.textContent = "";
        genderCheck.textContent = "✅";
     localStorage.setItem(
    "gender",
    genderField.value
);
    }
  updateErrorSummary();
});

// SSN field
// SSN field
const ssnField = document.querySelector('input[name="ssn"]');

// Format SSN while typing
ssnField.addEventListener('input', () => {
    let value = ssnField.value.replace(/\D/g, '');
    value = value.substring(0, 9);
    if (value.length > 5) {
        value = `${value.slice(0,3)}-${value.slice(3,5)}-${value.slice(5)}`;
    }
    else if (value.length > 3) {
        value = `${value.slice(0,3)}-${value.slice(3)}`;
    }
    ssnField.value = value;
    ssnField.style.border = "";
    document.getElementById("ssnError").textContent = "";
    document.getElementById("ssnCheck").textContent = "";
});
ssnField.addEventListener('blur', () => {
    const error = document.getElementById("ssnError");
    const ssnCheck = document.getElementById("ssnCheck");
    if (!validateSSN(ssnField.value)) {
        error.textContent = "SSN must contain 9 digits.";
        ssnField.style.border = "2px solid red";
        ssnCheck.textContent = "";
    }
    else {
        error.textContent = "";
        ssnField.style.border = "2px solid green";
        ssnCheck.textContent = "✅";
    }
    updateErrorSummary();
});

// Show / Hide SSN
const toggleSSNButton =
    document.getElementById("toggleSSN");
toggleSSNButton.addEventListener("click", () => {
    if (ssnField.type === "password") {
        ssnField.type = "text";
        toggleSSNButton.textContent = "Hide SSN";
    } else {
        ssnField.type = "password";
        toggleSSNButton.textContent = "Show SSN";
    }
});

const address1Field = document.querySelector('input[name="address1"]');
address1Field.addEventListener('input', () => {
    const error = document.getElementById("address1Error");
    const address1Check = document.getElementById("address1Check");
    if (!validateAddress1(address1Field.value)) {
        error.textContent = "Address must be 2–30 characters.";
       address1Check.textContent = "";
    } else {
        error.textContent = "";
        address1Check.textContent = "✅";
     localStorage.setItem(
    "address1",
    address1Field.value
);
    }
  updateErrorSummary();
});

const address2Field = document.querySelector('input[name="address2"]');
address2Field.addEventListener('input', () => {
    const error = document.getElementById("address2Error");
    if (!validateAddress2(address2Field.value)) {
        error.textContent = "Address must be 2–30 characters.";
    } else {
        error.textContent = "";
     localStorage.setItem(
    "address2",
    address2Field.value
);
    }
  updateErrorSummary();
});

const cityField = document.querySelector('input[name="city"]');
cityField.addEventListener('input', () => {
    const error = document.getElementById("cityError");
    if (!validateCity(cityField.value)) {
        error.textContent = "City must be 2–30 letters.";
    } else {
        error.textContent = "";
     localStorage.setItem(
    "city",
    cityField.value
);
    }
  updateErrorSummary();
});


const stateField = document.querySelector('select[name="state"]');
stateField.addEventListener('change', () => {
    const error = document.getElementById("stateError");
    if (!validateState(stateField.value)) {
        error.textContent = "Please select a state.";
    } else {
        error.textContent = "";
    }
  updateErrorSummary();
});

const zipField = document.querySelector('input[name="zip"]');
zipField.addEventListener('input', () => {
    const error = document.getElementById("zipError");
      document.getElementById("zipCheck").textContent = "";
     document.getElementById("cityCheck").textContent = "";
     document.getElementById("stateCheck").textContent = "";
    if (!validateZip(zipField.value)) {
        error.textContent = "ZIP must be 5 digits.";

    } else {
        error.textContent = "";
     localStorage.setItem(
    "state",
    stateField.value
);
    }
  updateErrorSummary();
});
zipField.addEventListener("blur", async () => {
    const zip = zipField.value.trim();
    if (zip.length !== 5) return;
    try {
        const response =
            await fetch(`https://api.zippopotam.us/us/${zip}`);
        if (!response.ok) {
            throw new Error("ZIP not found");
        }
        const data = await response.json();
        document.getElementById("city").value =
            data.places[0]["place name"];
        const stateAbbreviation =
            data.places[0]["state abbreviation"];
        const stateDropdown =
            document.getElementById("state");
        [...stateDropdown.options].forEach(option => {
            if (option.value === stateAbbreviation) {
                option.selected = true;
            }
        });
      document.getElementById("zipCheck").textContent = "✅";
      document.getElementById("cityCheck").textContent = "✅";
      document.getElementById("stateCheck").textContent = "✅";
    } catch (error) {
        console.error("ZIP lookup failed:", error);
        document.getElementById("zipError").textContent =
            "Unable to locate ZIP Code.";
     document.getElementById("zipCheck").textContent = "";
     document.getElementById("cityCheck").textContent = "";
     document.getElementById("stateCheck").textContent = "";
    }
});

const emailField = document.querySelector('input[name="email"]');
emailField.addEventListener('input', () => {
    const error = document.getElementById("emailError");
    const emailCheck = document.getElementById("emailCheck");
    const value = emailField.value.trim();
    // Don't complain until user actually types something
    if (value === "") {
        error.textContent = "";
        emailCheck.textContent = "";
    }
    else if (!validateEmail(value)) {
        error.textContent = "Invalid email format.";
        emailCheck.textContent = "";
    }
    else {
        error.textContent = "";
        emailCheck.textContent = "✅";
     localStorage.setItem(
    "email",
    emailField.value
);
    }
});

const userIDField = document.querySelector('input[name="userID"]');
userIDField.addEventListener('input', () => {
    const error = document.getElementById("userIDError");
    const userIDCheck = document.getElementById("userIDCheck");
    if (!validateUserID(userIDField.value)) {
        error.textContent = "User ID must start with a letter and be 5–30 characters.";
        userIDCheck.textContent = "";
    } else {
        error.textContent = "";
        userIDCheck.textContent = "✅";
     localStorage.setItem(
    "userID",
    userIDField.value
);
    }
  updateErrorSummary();
});

const passwordField = document.querySelector('input[name="password"]');
passwordField.addEventListener("focus", () => {
    document.getElementById("passwordRequirements").style.display =
        "block";
});


passwordField.addEventListener('input', () => {
    const error = document.getElementById("passwordError");
    const value = passwordField.value;
    const upperReq = document.getElementById("upperReq");
    const lowerReq = document.getElementById("lowerReq");
    const numberReq = document.getElementById("numberReq");
    const specialReq = document.getElementById("specialReq");
    const lengthReq = document.getElementById("lengthReq");
    const userID = userIDField.value.trim();
    const firstName = firstNameInput.value.trim();
    const lastName = lastNameField.value.trim();

if (/[A-Z]/.test(value)) {
    upperReq.textContent =
        "✅ Must contain an uppercase letter";
    upperReq.style.color = "green";
}
else {
    upperReq.textContent =
        "❌ Must contain an uppercase letter";
    upperReq.style.color = "red";
}
if (/[a-z]/.test(value)) {
    lowerReq.textContent =
        "✅ Must contain a lowercase letter";
    lowerReq.style.color = "green";
}
else {
    lowerReq.textContent =
        "❌ Must contain a lowercase letter";
    lowerReq.style.color = "red";
}

if (/\d/.test(value)) {
    numberReq.textContent =
        "✅ Must contain a number";
    numberReq.style.color = "green";
}
else {
    numberReq.textContent =
        "❌ Must contain a number";
    numberReq.style.color = "red";
}

if (/[!@#%^&*()\-_=+\\/><.,`~]/.test(value)) {
    specialReq.textContent =
        "✅ Must contain a special character";
    specialReq.style.color = "green";
}
else {
    specialReq.textContent =
        "❌ Must contain a special character";
    specialReq.style.color = "red";
}
if (value.length >= 8 && value.length <= 30) {
    lengthReq.textContent =
        "✅ Must be 8-30 characters";
    lengthReq.style.color = "green";
}
else {
    lengthReq.textContent =
        "❌ Must be 8-30 characters";
    lengthReq.style.color = "red";
}


 
    let messages = [];

    if (value.length < 8 || value.length > 30) {
        messages.push("Must be 8–30 characters.");
    }
    if (!/[A-Z]/.test(value)) {
        messages.push("Must contain an uppercase letter.");
    }
    if (!/[a-z]/.test(value)) {
        messages.push("Must contain a lowercase letter.");
    }
    if (!/\d/.test(value)) {
        messages.push("Must contain a number.");
    }
    if (!/[!@#%^&*()\-_=+\\/><.,`~]/.test(value)) {
        messages.push("Must contain a special character.");
    }
    const pw = value.toLowerCase();
    if (pw.includes(userID.toLowerCase())) {
        messages.push("Cannot contain your User ID.");
    }
    if (pw.includes(firstName.toLowerCase())) {
        messages.push("Cannot contain your first name.");
    }
    if (pw.includes(lastName.toLowerCase())) {
        messages.push("Cannot contain your last name.");
    }

    // Display messages
    const passwordCheck = document.getElementById("passwordCheck");
    if (messages.length > 0) {
        error.textContent = messages.join(" ");
        passwordCheck.textContent = "";
    } else {
        error.textContent = "";
        passwordCheck.textContent = "✅";
    }
});


const confirmPasswordField = document.querySelector('input[name="confirmPassword"]');
confirmPasswordField.addEventListener('input', () => {
    const error = document.getElementById("confirmPasswordError");
    const confirmPasswordCheck = document.getElementById("confirmPasswordCheck")
    if (!validateConfirmPassword(passwordField.value, confirmPasswordField.value)) {
        error.textContent = "Passwords do not match.";
         confirmPasswordCheck.textContent = "";
    } else {
        error.textContent = "";
        confirmPasswordCheck.textContent = "✅";
    }
  updateErrorSummary();
});

const symptomsField = document.querySelector('textarea[name="symptoms"]');
symptomsField.addEventListener('input', () => {
    const error = document.getElementById("symptomsError");
    if (!validateSymptoms(symptomsField.value)) {
        error.textContent = "Quotes are not allowed.";
    } else {
        error.textContent = "";
    }
  updateErrorSummary();
});

const insuranceFields = document.querySelectorAll('input[name="insurance"]');
insuranceFields.forEach(radio => {
    radio.addEventListener('change', () => {
        const error = document.getElementById("insuranceError");
        const value = document.querySelector('input[name="insurance"]:checked')?.value || "";
        if (!validateInsurance(value)) {
            error.textContent = "Please select Yes or No.";
        } else {
            error.textContent = "";
        }
      updateErrorSummary();
    });
});

const sliderField = document.getElementById("healthSlider");
sliderField.addEventListener('change', () => {
    const error = document.getElementById("healthError");
    if (!validateSlider(sliderField.value)) {
        error.textContent = "Health rating must be 1–10.";
    } else {
        error.textContent = "";
    }
  updateErrorSummary();
});




// Confirm Password: show if error occurs
confirmPassword.addEventListener('blur', () => {
    const warning = document.getElementById("confirmPasswordWarning");
    const pw = password.value.trim();
    const cpw = confirmPassword.value.trim();
if (pw === "" || cpw === "") {
    warning.textContent = "Password fields cannot be blank.";
    confirmPassword.style.border = "4px solid red";
    return;
}

if (pw !== cpw) {
    warning.textContent = "Passwords do not match.";
    confirmPassword.style.border = "4px solid red";
    return;
}

warning.textContent = "";
confirmPassword.style.border = "4px solid green";


});


//Date of Birth: min and max so it moves with the date. 
const dobField = document.querySelector('input[name="dob"]');
if (dobField) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const maxDate = `${yyyy}-${mm}-${dd}`;
    const minYear = yyyy - 120;
    const minDate = `${minYear}-${mm}-${dd}`;
    dobField.setAttribute("max", maxDate);
    dobField.setAttribute("min", minDate);
}


 const form = document.querySelector('form');
form.addEventListener('submit', (e) => {
    e.preventDefault();

    let errors = [];

    const firstName = document.querySelector('input[name="firstName"]').value.trim();
    if (!validateFirstName(firstName)) {
        errors.push("First Name is invalid.");
        document.getElementById("firstNameError").textContent = "Invalid first name.";
    }

    const lastName = document.querySelector('input[name="lastName"]').value.trim();
    if (!validateLastName(lastName)) {
        errors.push("Last Name is invalid.");
        document.getElementById("lastNameError").textContent = "Invalid last name.";
    }

    const passwordValue = document.querySelector('input[name="password"]').value;
    const userID = document.querySelector('input[name="userID"]').value.trim();
    const firstNameValue = document.querySelector('input[name="firstName"]').value.trim();
    const lastNameValue = document.querySelector('input[name="lastName"]').value.trim();

    if (!validatePassword(passwordValue, userID, firstNameValue, lastNameValue)) {
        errors.push("Password is invalid.");
        document.getElementById("passwordError").textContent = "Invalid password.";
    }

    const confirmPasswordValue = document.querySelector('input[name="confirmPassword"]').value;

    if (!validateConfirmPassword(passwordValue, confirmPasswordValue)) {
        errors.push("Passwords do not match.");
        document.getElementById("confirmPasswordError").textContent = "Passwords do not match.";
    }

    if (errors.length > 0) {
        alert("Please fix the errors before submitting.");
        return;
    }
    showReviewModal();

});
//js for the slider to adjust its value live
const slider = document.getElementById("healthSlider");
const output = document.getElementById("healthValue");

if (slider && output) {
    output.textContent = slider.value;
    slider.oninput = function() {
        output.textContent = this.value;
    };
}

//First Name validation
function validateFirstName(firstName) {
    const name = firstName.trim();
    if (name.length < 2 || name.length > 30) {
        return false;
    }
    const regex = /^[A-Za-z'\-]{2,30}$/;
    return regex.test(name);
}
// Middle Initial Validation
function validateMiddleInitial(mi) {
    if (mi.trim() === "") return true; // optional
    const regex = /^[A-Za-z]$/;
    return regex.test(mi);
}
// Last Name Validation
function validateLastName(lastName) {
    const name = lastName.trim();
    const regex = /^[A-Za-z'\-]{2,30}$/;
    return regex.test(name);
}
// Date of Birth Validation
function validateDOB(dob) {
    if (!dob) return false;
    const today = new Date();
    const birthDate = new Date(dob);
    const ageLimit = new Date();
    ageLimit.setFullYear(today.getFullYear() - 120);
    if (birthDate > today) return false;
    if (birthDate < ageLimit) return false;
    return true;
}
// Gender Validation
function validateGender(gender) {
    return gender !== "" && gender !== "--Select Gender--";
}

//SSN validation
function validateSSN(ssn) {
     const digitsOnly = ssn.replace(/\D/g, '');
    return digitsOnly.length === 9;
}

// Address1 Validation
function validateAddress1(addr) {
    const regex = /^.{2,30}$/;
    return regex.test(addr.trim());
}
// Address2: optional, but Validation if used
function validateAddress2(addr) {
    if (addr.trim() === "") return true;
    const regex = /^.{2,30}$/;
    return regex.test(addr.trim());
}
//City Validation
function validateCity(city) {
    const regex = /^[A-Za-z'\- ]{2,30}$/;
    return regex.test(city.trim());
}


// State Validation
function validateState(state) {
    return state !== "";
}
// ZIP Code Validation
function validateZip(zip) {
    const regex = /^\d{5}(-\d{4})?$/;
    return regex.test(zip.trim());
}
// Email Validation
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email.trim());
}

// UserID Validation
function validateUserID(userID) {
    const regex = /^[A-Za-z][A-Za-z0-9_-]{4,29}$/;
    return regex.test(userID.trim());
}
// Password Validation
function validatePassword(password, userID, firstName, lastName) {
    const regex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#%^&*()\-_=+\\/><.,`~]).{8,30}$/;
    if (!regex.test(password)) return false;
    const pw = password.toLowerCase();
    const uid = userID.toLowerCase();
    const fn = firstName.toLowerCase();
    const ln = lastName.toLowerCase();
    if (pw === uid) return false;
    if (pw.includes(uid)) return false;
    if (pw.includes(fn)) return false;
    if (pw.includes(ln)) return false;

    return true;
}


// Confirm Password Validation
function validateConfirmPassword(password, confirmPassword) {
    if (password.trim() === "" || confirmPassword.trim() === "") {
        return false;
    }
    return password === confirmPassword;
}

// Symptoms Validation
function validateSymptoms(symptoms) {
    const regex = /^[^"]*$/;
    return regex.test(symptoms);
}
// Insurance Validation
function validateInsurance(insurance) {
    return insurance === "yes" || insurance === "no";
}

// Slider Validation
function validateSlider(value) {
    const num = Number(value);
    return num >= 1 && num <= 10;
}


//Review Button javascript
const reviewButton = document.getElementById("reviewButton");
const reviewArea = document.getElementById("reviewArea");

function formatResult(label, value, pass) {
    const status = pass ? "PASS" : "FAIL";
    return `<p><strong>${label}:</strong> ${value} — <span style="color:${pass ? 'green' : 'red'}">${status}</span></p>`;
}


function updateErrorSummary() {

    const errorSpans = document.querySelectorAll(".error");
    let errorCount = 0;
    errorSpans.forEach(span => {
        if (span.textContent.trim() !== "") {
            errorCount++;
        }
    });
    //errorCount = Math.max(0, errorCount - 1);
   
    const firstName = document.querySelector('input[name="firstName"]').value.trim();
    const lastName = document.querySelector('input[name="lastName"]').value.trim();
    const dob = document.querySelector('input[name="dob"]').value;
    const gender = document.querySelector('select[name="gender"]').value;
    const ssn = document.querySelector('input[name="ssn"]').value.trim();
    const address1 = document.querySelector('input[name="address1"]').value.trim();
    const city = document.querySelector('input[name="city"]').value.trim();
    const state = document.querySelector('select[name="state"]').value;
    const zip = document.querySelector('input[name="zip"]').value.trim();
    const email = document.querySelector('input[name="email"]').value.trim();
    const userID = document.querySelector('input[name="userID"]').value.trim();
    const password = document.querySelector('input[name="password"]').value;
    const confirmPassword = document.querySelector('input[name="confirmPassword"]').value;
    const insurance = document.querySelector('input[name="insurance"]:checked')?.value || "";
    const requiredFieldsComplete =
        firstName !== "" &&
        lastName !== "" &&
        dob !== "" &&
        gender !== "" &&
        ssn !== "" &&
        address1 !== "" &&
        city !== "" &&
        state !== "" &&
        zip !== "" &&
        email !== "" &&
        userID !== "" &&
        password !== "" &&
        confirmPassword !== "" &&
        insurance !== "";

    const summary = document.getElementById("errorSummary");
    const submitBtn = document.getElementById("submitBtn");

    if (errorCount > 0) {
        summary.textContent = `⚠ ${errorCount} Error(s) Remaining`;
        summary.style.color = "red";
        submitBtn.disabled = true;
    } else if (!requiredFieldsComplete) {
        summary.textContent = "Please complete all required fields.";
        summary.style.color = "orange";
        submitBtn.disabled = true;
    } else {
        summary.textContent = "✓ No Errors Found - Ready To Submit";
        summary.style.color = "green";
        submitBtn.disabled = false;
    }
}

reviewButton.addEventListener("click", function () {
    const firstName = document.querySelector('input[name="firstName"]').value.trim();
    const middleInitial = document.querySelector('input[name="middleInitial"]').value.trim();
    const lastName = document.querySelector('input[name="lastName"]').value.trim();
    const dob = document.querySelector('input[name="dob"]').value;
    const gender = document.querySelector('select[name="gender"]').value;
    const ssn = document.querySelector('input[name="ssn"]').value.trim();

    const address1 = document.querySelector('input[name="address1"]').value.trim();
    const address2 = document.querySelector('input[name="address2"]').value.trim();
    const city = document.querySelector('input[name="city"]').value.trim();
    const state = document.querySelector('select[name="state"]').value;
    const zip = document.querySelector('input[name="zip"]').value.trim();
    const email = document.querySelector('input[name="email"]').value.trim();
    const userID = document.querySelector('input[name="userID"]').value.trim();
    const passwordValue = document.querySelector('input[name="password"]').value;
    const confirmPasswordValue = document.querySelector('input[name="confirmPassword"]').value;
    const symptoms = document.querySelector('textarea[name="symptoms"]').value.trim();
    const insurance = document.querySelector('input[name="insurance"]:checked')?.value || "";
    const health = document.getElementById("healthSlider").value;
    const zipShort = zip.includes("-") ? zip.split("-")[0] : zip;
    const userIDlower = userID.toLowerCase();
    const maskedPassword = "*".repeat(passwordValue.length);
    const ssnMasked = "*".repeat(ssn.length);



reviewArea.innerHTML = `
    <h3>Review Output</h3>
  ${formatResult("First Name", firstName, validateFirstName(firstName))}
 ${formatResult("Middle Initial", middleInitial, validateMiddleInitial(middleInitial))}
 ${formatResult("Last Name", lastName, validateLastName(lastName))}
 ${formatResult("Date of Birth", dob, validateDOB(dob))}
 ${formatResult("Gender", gender, validateGender(gender))}
 ${formatResult("SSN", ssnMasked, validateSSN(ssn))}
 ${formatResult("Address 1", address1, validateAddress1(address1))}
 ${formatResult("Address 2", address2, validateAddress2(address2))}
 ${formatResult("City", city, validateCity(city))}
 ${formatResult("State", state, validateState(state))}
 ${formatResult("ZIP", zipShort, validateZip(zip))}
 ${formatResult("Email", email, validateEmail(email))}
 ${formatResult("User ID", userIDlower, validateUserID(userID))}
 ${formatResult("Password", maskedPassword, validatePassword(passwordValue, userID, firstName, lastName))}
 ${formatResult("Confirm Password", maskedPassword, validateConfirmPassword(passwordValue, confirmPasswordValue))}
 ${formatResult("Symptoms", symptoms, validateSymptoms(symptoms))}
 ${formatResult("Insurance", insurance, validateInsurance(insurance))}
 ${formatResult("Health Rating", health, validateSlider(health))}

`;
});

window.addEventListener("load", () => {
    const savedName = getCookie("firstName");
    const welcome =
        document.getElementById("welcomeMessage");
    const button =
        document.getElementById("newUserBtn");
    if (savedName !== "") {
        welcome.textContent =
            `Welcome Back, ${savedName}`;
        button.style.display = "inline-block";
    }
    else {
        welcome.textContent =
            "Welcome New User";
    }
});

document.getElementById("newUserBtn")
.addEventListener("click", () => {
    deleteCookie("firstName");
    localStorage.clear();
    location.reload();
});

function showReviewModal() {
    const modal =
        document.getElementById("reviewModal");
    const content =
        document.getElementById("modalReviewContent");
    const firstName =
        document.querySelector('input[name="firstName"]').value;
    const middleInitial =
        document.querySelector('input[name="middleInitial"]').value || "N/A";
    const lastName =
        document.querySelector('input[name="lastName"]').value;
    const dob =
        document.querySelector('input[name="dob"]').value;
    const gender =
        document.querySelector('select[name="gender"]').value;
    const ssn =
        document.querySelector('input[name="ssn"]').value;
    const address1 =
        document.querySelector('input[name="address1"]').value;
    const address2 =
        document.querySelector('input[name="address2"]').value || "N/A";
    const city =
        document.querySelector('input[name="city"]').value;
    const state =
        document.querySelector('select[name="state"]').value;
    const zip =
        document.querySelector('input[name="zip"]').value;
    const email =
        document.querySelector('input[name="email"]').value;
    const userID =
        document.querySelector('input[name="userID"]').value;
    const insurance =
        document.querySelector(
            'input[name="insurance"]:checked'
        )?.value || "Not Selected";
    const medicalHistory =
        [...document.querySelectorAll('input[name="history"]:checked')]
            .map(cb => cb.value)
            .join(", ") || "None Selected";
    content.innerHTML = `
        <p><strong>First Name:</strong> ${firstName}</p>
        <p><strong>Middle Initial:</strong> ${middleInitial}</p>
        <p><strong>Last Name:</strong> ${lastName}</p>
        <p><strong>Date of Birth:</strong> ${dob}</p>
        <p><strong>Gender:</strong> ${gender}</p>
        <p><strong>SSN:</strong> ${ssn}</p>
        <hr>
        <p><strong>Address Line 1:</strong> ${address1}</p>
        <p><strong>Address Line 2:</strong> ${address2}</p>
        <p><strong>City:</strong> ${city}</p>
        <p><strong>State:</strong> ${state}</p>
        <p><strong>ZIP:</strong> ${zip}</p>
        <hr>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>User ID:</strong> ${userID}</p>
        <p><strong>Insurance:</strong> ${insurance}</p>
        <p><strong>Medical History:</strong> ${medicalHistory}</p>
    `;
    modal.style.display = "block";
}

window.addEventListener("load", () => {
    document.getElementById("editButton")
        .addEventListener("click", () => {
            document.getElementById("reviewModal").style.display =
                "none";
        });
    document.getElementById("confirmButton")
.addEventListener("click", () => {
    const rememberMe =
        document.getElementById("rememberMe").checked;
    const firstName =
        document.querySelector('input[name="firstName"]').value;
    if (rememberMe) {
        setCookie("firstName", firstName, 30);
    } else {
        deleteCookie("firstName");
        localStorage.clear();
    }
    window.location.href =
        "thankyou.html";

});
});

let inactivityTimer;
let warningTimer;

function resetInactivityTimer() {
    clearTimeout(inactivityTimer);
    clearTimeout(warningTimer);
    document.getElementById("timeoutModal").style.display =
        "none";
    inactivityTimer = setTimeout(showTimeoutWarning, 300000);
}

function showTimeoutWarning() {
    document.getElementById("timeoutModal").style.display =
        "block";
    warningTimer = setTimeout(resetForm, 60000);
}

function resetForm() {
    document.querySelector("form").reset();
    document.getElementById("timeoutModal").style.display =
        "none";
    updateErrorSummary();
}

document.getElementById("stayActiveButton")
.addEventListener("click", () => {
    resetInactivityTimer();
});

document.addEventListener("click",
    resetInactivityTimer);
document.addEventListener("keypress",
    resetInactivityTimer);
document.addEventListener("mousemove",
    resetInactivityTimer);

resetInactivityTimer();

window.addEventListener("load", () => {
const savedFirstName = localStorage.getItem("firstName");
if (savedFirstName) {
    document.querySelector('input[name="firstName"]').value =
        savedFirstName;
}
const savedMiddleInitial = localStorage.getItem("middleInitial");
if (savedMiddleInitial) {
    document.querySelector('input[name="middleInitial"]').value =
        savedMiddleInitial;
}
const savedLastName = localStorage.getItem("lastName");
if (savedLastName) {
    document.querySelector('input[name="lastName"]').value =
        savedLastName;
}
const savedDOB = localStorage.getItem("dob");
if (savedDOB) {
    document.querySelector('input[name="dob"]').value =
        savedDOB;
}
const savedGender = localStorage.getItem("gender");
if (savedGender) {
    document.querySelector('select[name="gender"]').value =
        savedGender;
}
const savedAddress1 = localStorage.getItem("address1");
if (savedAddress1) {
    document.querySelector('input[name="address1"]').value =
        savedAddress1;
}
const savedAddress2 = localStorage.getItem("address2");
if (savedAddress2) {
    document.querySelector('input[name="address2"]').value =
        savedAddress2;
}
const savedCity = localStorage.getItem("city");
if (savedCity) {
    document.querySelector('input[name="city"]').value =
        savedCity;
}
const savedState = localStorage.getItem("state");
if (savedState) {
    document.querySelector('select[name="state"]').value =
        savedState;
}
const savedZip = localStorage.getItem("zip");
if (savedZip) {
    document.querySelector('input[name="zip"]').value =
        savedZip;
}
const savedEmail = localStorage.getItem("email");
if (savedEmail) {
    document.querySelector('input[name="email"]').value =
        savedEmail;
}
const savedUserID = localStorage.getItem("userID");
if (savedUserID) {
    document.querySelector('input[name="userID"]').value =
        savedUserID;
}
 
});
