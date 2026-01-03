// motivational button
document.addEventListener("click", e => {
  if (e.target.id === "motivate") {
    document.getElementById("message").textContent =
      "You’ve got this, Rishika! Keep going!";
  }
});

// contact form handler
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    document.getElementById("formResult").textContent =
      "Thank you for your message, " + name + "!";
  });
}

// small “project”
function play() {
  alert("🎉 Nice job checking out my project!");
}
