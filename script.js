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

// Website enquiries are stored directly in the private EcoPack CRM database.
const requestForm = document.getElementById("request-form");
if (requestForm) {
  requestForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!requestForm.reportValidity()) return;
    const submitButton = requestForm.querySelector('button[type="submit"]');
    const note = requestForm.querySelector(".form-note");
    submitButton.disabled = true;
    submitButton.textContent = "Sending request…";
    const value = (name) => {
      const field = requestForm.querySelector('[name="' + name + '"]');
      return field ? field.value.trim() : "";
    };
    const payload = {
      name: value("Name"),
      email: value("Email"),
      business_name: value("Business / brand") || null,
      product: value("Product"),
      packaging_type: value("Packaging type") || null,
      approximate_size: value("Approximate size") || null,
      estimated_quantity: value("Estimated quantity") || null,
      budget_range: value("Budget range") || null,
      details: value("Additional details") || null,
      source: "website",
      status: "new"
    };
    try {
      const response = await fetch("https://lyiewqmjswipjufddogi.supabase.co/rest/v1/leads", {
        method: "POST",
        headers: {
          "apikey": "sb_publishable_euEeAiFWSuNQl0-cC8ItNw_VKqeAiVT",
          "Authorization": "Bearer sb_publishable_euEeAiFWSuNQl0-cC8ItNw_VKqeAiVT",
          "Content-Type": "application/json",
          "Prefer": "return=minimal"
        },
        body: JSON.stringify(payload)
      });
      if (!response.ok) throw new Error("Request could not be saved. Please email soekhubzone@gmail.com directly.");
      requestForm.reset();
      if (note) note.textContent = "Thank you. Your enquiry has been submitted to EcoPack Studio.";
      submitButton.textContent = "Request submitted ✓";
    } catch (error) {
      if (note) note.textContent = error.message;
      submitButton.disabled = false;
      submitButton.textContent = "Try again";
    }
  });
}
