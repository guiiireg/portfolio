import nodemailer from "nodemailer";

const subjects = {
  internship: "Proposition de stage",
  job: "Opportunité professionnelle",
  collaboration: "Collaboration",
  project: "Discussion autour d'un projet",
  other: "Autre",
};

function create_transporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: false,
    requireTLS: true,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD,
    },
    connectionTimeout: 5000,
    socketTimeout: 10000,
  });
}

function parse_body(body) {
  const data =
    typeof body === "string"
      ? Object.fromEntries(new URLSearchParams(body))
      : (body ?? {});

  return Object.fromEntries(
    Object.entries(data).map(([key, value]) => [
      key,
      typeof value === "string" ? value.trim() : "",
    ]),
  );
}

function validate_message(data) {
  const email_pattern = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/;

  return (
    data.full_name?.length > 0 &&
    data.full_name.length <= 100 &&
    data.email?.length <= 254 &&
    email_pattern.test(data.email) &&
    (data.company?.length ?? 0) <= 150 &&
    Object.hasOwn(subjects, data.subject) &&
    data.message?.length > 0 &&
    data.message.length <= 3000
  );
}

async function send_message(data) {
  const transporter = create_transporter();

  return transporter.sendMail({
    from: process.env.SMTP_USER,
    to: process.env.CONTACT_EMAIL,
    replyTo: data.email,
    subject: `[Portfolio] ${subjects[data.subject]}`,
    text: [
      `Nom : ${data.full_name}`,
      `Email : ${data.email}`,
      `Entreprise : ${data.company || "Non renseignée"}`,
      `Motif : ${subjects[data.subject]}`,
      "",
      data.message,
    ].join("\n"),
  });
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({
      error: "Méthode non autorisée.",
    });
  }

  const data = parse_body(req.body);

  if (data.website) {
    return res.status(400).json({
      error: "Requête invalide.",
    });
  }

  if (!validate_message(data)) {
    return res.status(400).json({
      error: "Les informations transmises sont invalides.",
    });
  }

  try {
    await send_message(data);
    return res.status(200).json({
      message: "Votre message a bien été envoyé.",
    });
  } catch {
    return res.status(500).json({
      error: "Impossible d'envoyer votre message.",
    });
  }
}
