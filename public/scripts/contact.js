const form = document.querySelector(".contact-form");
const note = document.getElementById("form-status");

if (form && note) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const button = form.querySelector('button[type="submit"]');

    if (!form.reportValidity()) {
      note.dataset.state = "error";
      note.textContent = "Please fill in your name, a valid email and a message.";
      return;
    }

    note.dataset.state = "";
    note.textContent = "Sending…";
    if (button) button.disabled = true;

    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          company: data.get("company"),
        }),
      });

      if (response.ok) {
        form.reset();
        note.textContent =
          "Thank you. Your message has been sent and we will reply by email.";
        return;
      }

      note.dataset.state = "error";
      note.textContent =
        response.status === 429
          ? "Too many messages in a short time. Please wait a minute and try again."
          : "That did not work. Please try again, or write to us by email.";
    } catch {
      note.dataset.state = "error";
      note.textContent =
        "That did not work. Check your connection, or write to us by email.";
    } finally {
      if (button) button.disabled = false;
    }
  });
}
