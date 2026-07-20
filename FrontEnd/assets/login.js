const sendButton = document.querySelector(".send-button");
const email = document.getElementById("email");
const password = document.getElementById("password");
const h3 = document.getElementById("error");

sendButton.addEventListener("click", (event) => {

  event.preventDefault();

  fetch("http://localhost:5678/api/users/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({
      email: email.value,
      password: password.value
    })
  })

  .then((response) => {
    if (response.ok) {
      h3.style.display = "none";
      return response.json();

    } else {
      h3.style.display = "block";
    }
  })

  .then((data) => {
    console.log(data);
    localStorage.setItem("token", data.token);
    window.location.href="index.html"
  })

  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.log(error);
  });

});