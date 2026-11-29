const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "×" : "☰";
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.textContent = "☰";
  }));
}
document.getElementById("year").textContent = new Date().getFullYear();

// Customer enquiry: prepare a pre-filled email; nothing is stored on this static site.
const requestForm = document.getElementById("request-form");
if (requestForm) {
  requestForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!requestForm.reportValidity()) return;
    const formData = new FormData(requestForm);
    const lines = [];
    for (const [key, value] of formData.entries()) {
      lines.push(key + ": " + (String(value).trim() || "Not provided"));
    }
    const subject = "EcoPack Studio packaging enquiry";
    const body = [
      "Hello EcoPack Studio,",
      "",
      "I would like to discuss a packaging enquiry.",
      "",
      ...lines,
      "",
      "Thank you."
    ].join("\n");
    const mailto = "mailto:soekhubzone@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    window.location.href = mailto;
  });
}
