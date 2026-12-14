const contactForm = document.getElementById("contact-form");
const contactStatus = document.getElementById("contact-status");

if (contactForm && contactStatus) {
  const submitButton = contactForm.querySelector('button[type="submit"]');

  const setStatus = (state, message) => {
    contactStatus.dataset.status = state;
    contactStatus.textContent = message;
  };

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (submitButton) {
      submitButton.disabled = true;
    }

    setStatus("loading", "Envoi du message en cours...");

    try {
      const formData = new FormData(contactForm);
      const payload = Object.fromEntries(formData.entries());

      const response = await fetch(contactForm.action, {
        method: contactForm.method,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.error || "Une erreur est survenue lors de l'envoi.",
        );
      }

      setStatus(
        "success",
        "Message envoyé avec succès. Merci pour votre contact !",
      );
      contactForm.reset();
    } catch (error) {
      setStatus(
        "error",
        error instanceof Error
          ? error.message
          : "Impossible d'envoyer le message pour le moment.",
      );
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
      }
    }
  });
}
