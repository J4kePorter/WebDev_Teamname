const contactForm = document.getElementById("contactForm");

if (contactForm instanceof HTMLFormElement) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const submission = Object.fromEntries(new FormData(contactForm));
    localStorage.setItem("contactSubmission", JSON.stringify(submission));

    alert("Your form was saved in this browser.");
    contactForm.reset();
  });
}