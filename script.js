// Smooth scroll to section
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Contact form submit (just for demo)
document.querySelector("form").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Message Sent! 🚀");
});
