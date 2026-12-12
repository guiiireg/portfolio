const form = document.querySelector("#contact-form");
const status = document.querySelector("#contact-status");
const button = form.querySelector('button[type="submit"]');

async function submit_message(event) {
  event.preventDefault();

  const data = Object.fromEntries(new FormData(form));

  button.disabled = true;
  status.textContent = "Envoi du message en cours...";

  try {
    const response = await fetch(form.action, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error);
    }

    status.textContent = result.message;
    form.reset();
  } catch (error) {
    status.textContent = error.message || "Une erreur est survenue.";
  } finally {
    button.disabled = false;
  }
}

form.addEventListener("submit", submit_message);
