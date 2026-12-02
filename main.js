const contactForm = document.getElementById("contactForm");

if (contactForm instanceof HTMLFormElement) {
  const fname = document.getElementById("fname");

  if (fname instanceof HTMLInputElement) {
    if (!fname.hasAttribute("type") || fname.getAttribute("type") === "") {
      fname.setAttribute("type", "text");
      alert("correct mate");
    }

    console.log("type is", fname.getAttribute("type"), "is text =", fname.type === "text");
  }

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const submission = Object.fromEntries(new FormData(contactForm));
    localStorage.setItem("contactSubmission", JSON.stringify(submission));

    alert("Your form was saved in this browser.");
    contactForm.reset();
  });
}
