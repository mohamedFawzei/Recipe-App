export class Contact {
  constructor() {}

  showContact() {
    document.getElementById("rowData").innerHTML = `
        <div class="contact min-vh-100 d-flex justify-content-center align-items-center w-100">
            <div class="container w-75 text-center">
                <div class="row g-4">
                    <div class="col-md-6">
                     
                        <input id="nameInput" onkeyup="window.contact.validation(this)" type="text" class="form-control bg-transparent text-white" placeholder="Enter Your Name">
                        <div id="nameAlert" class="alert alert-danger w-100 mt-2 d-none">
                            Special characters and numbers not allowed
                        </div>
                    </div>
                    <div class="col-md-6">
                        <input id="emailInput" onkeyup="window.contact.validation(this)" type="email" class="form-control bg-transparent text-white" placeholder="Enter Your Email">
                        <div id="emailAlert" class="alert alert-danger w-100 mt-2 d-none">
                            Email not valid *exemple@yyy.zzz
                        </div>
                    </div>
                    <div class="col-md-6">
                        <input id="phoneInput" onkeyup="window.contact.validation(this)" type="text" class="form-control bg-transparent text-white" placeholder="Enter Your Phone">
                        <div id="phoneAlert" class="alert alert-danger w-100 mt-2 d-none">
                            Enter valid Phone Number
                        </div>
                    </div>
                    <div class="col-md-6">
                        <input id="ageInput" onkeyup="window.contact.validation(this)" type="number" class="form-control bg-transparent text-white" placeholder="Enter Your Age">
                        <div id="ageAlert" class="alert alert-danger w-100 mt-2 d-none">
                            Enter valid Age
                        </div>
                    </div>
                    <div class="col-md-6">
                        <input id="passwordInput" onkeyup="window.contact.validation(this)" type="password" class="form-control bg-transparent text-white" placeholder="Enter Your Password">
                        <div id="passwordAlert" class="alert alert-danger w-100 mt-2 d-none">
                            Enter valid password (Min 8 chars, at least 1 letter and 1 number)
                        </div>
                    </div>
                    <div class="col-md-6">
                        <input id="repasswordInput" onkeyup="window.contact.validation(this)" type="password" class="form-control bg-transparent text-white" placeholder="Repassword">
                        <div id="repasswordAlert" class="alert alert-danger w-100 mt-2 d-none">
                            Enter valid repassword
                        </div>
                    </div>
                </div>
                <button id="submitBtn" disabled class="btn btn-outline-danger px-2 mt-3">Submit</button>
            </div>
        </div>`;

    document.getElementById("searchContainer").innerHTML = "";
    document.getElementById("recipeDetails").classList.add("d-none");
    document.getElementById("rowData").classList.remove("d-none");
    document.getElementById("submitBtn").addEventListener("click", () => {
      console.log("Form Submitted");

      document.getElementById("nameInput").value = "";
      document.getElementById("emailInput").value = "";
      document.getElementById("phoneInput").value = "";
      document.getElementById("ageInput").value = "";
      document.getElementById("passwordInput").value = "";
      document.getElementById("repasswordInput").value = "";

      // disabled btn
      document.getElementById("submitBtn").setAttribute("disabled", "true");

      // delete validation classes
      document
        .querySelectorAll(".is-valid")
        .forEach((el) => el.classList.remove("is-valid"));
    });
  }

  validation(input) {
    const nameInput = document.getElementById("nameInput");
    const emailInput = document.getElementById("emailInput");
    const phoneInput = document.getElementById("phoneInput");
    const ageInput = document.getElementById("ageInput");
    const passwordInput = document.getElementById("passwordInput");
    const repasswordInput = document.getElementById("repasswordInput");

    const nameRegex = /^[a-zA-Z ]+$/;
    const emailRegex =
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    const phoneRegex =
      /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
    const ageRegex = /^[1-9][0-9]?$|^100$/;
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

    // save the result true/false to use in the button below.
    const isNameValid = nameRegex.test(nameInput.value);
    const isEmailValid = emailRegex.test(emailInput.value);
    const isPhoneValid = phoneRegex.test(phoneInput.value);
    const isAgeValid = ageRegex.test(ageInput.value);
    const isPasswordValid = passwordRegex.test(passwordInput.value);
    const isRepasswordValid =
      repasswordInput.value === passwordInput.value &&
      repasswordInput.value !== "";

    // check who the input was sent to the function and we check it
    if (input) {
      if (input.id === "nameInput") {
        isNameValid
          ? document.getElementById("nameAlert").classList.add("d-none")
          : document.getElementById("nameAlert").classList.remove("d-none");
      }
      if (input.id === "emailInput") {
        isEmailValid
          ? document.getElementById("emailAlert").classList.add("d-none")
          : document.getElementById("emailAlert").classList.remove("d-none");
      }
      if (input.id === "phoneInput") {
        isPhoneValid
          ? document.getElementById("phoneAlert").classList.add("d-none")
          : document.getElementById("phoneAlert").classList.remove("d-none");
      }
      if (input.id === "ageInput") {
        isAgeValid
          ? document.getElementById("ageAlert").classList.add("d-none")
          : document.getElementById("ageAlert").classList.remove("d-none");
      }
      if (input.id === "passwordInput") {
        isPasswordValid
          ? document.getElementById("passwordAlert").classList.add("d-none")
          : document.getElementById("passwordAlert").classList.remove("d-none");
        //f we change the password, we must also check the reset password
        if (repasswordInput.value !== "") {
          repasswordInput.value === passwordInput.value
            ? document.getElementById("repasswordAlert").classList.add("d-none")
            : document
                .getElementById("repasswordAlert")
                .classList.remove("d-none");
        }
      }
      if (input.id === "repasswordInput") {
        isRepasswordValid
          ? document.getElementById("repasswordAlert").classList.add("d-none")
          : document
              .getElementById("repasswordAlert")
              .classList.remove("d-none");
      }
    }

    // controlling the Submit button
    if (
      isNameValid &&
      isEmailValid &&
      isPhoneValid &&
      isAgeValid &&
      isPasswordValid &&
      isRepasswordValid
    ) {
      document.getElementById("submitBtn").removeAttribute("disabled");
    } else {
      document.getElementById("submitBtn").setAttribute("disabled", "true");
    }
  }
}
