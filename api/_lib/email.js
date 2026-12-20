const nodemailer = require("nodemailer");

const escapeHtml = (value) =>
  String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const buildMessageSummary = (entry) => {
  const lines = [
    entry.referenceId ? `Reference ID: ${entry.referenceId}` : "",
    `Source: ${entry.source}`,
    `Name: ${entry.name}`,
    `Email: ${entry.email}`,
    entry.phone ? `Phone: ${entry.phone}` : "",
    entry.company ? `Company: ${entry.company}` : "",
    `Subject: ${entry.subject || entry.projectType || "Message"}`,
    entry.projectType ? `Project Type: ${entry.projectType}` : "",
    entry.budget ? `Budget: ${entry.budget}` : "",
    entry.timeline ? `Timeline: ${entry.timeline}` : "",
    `Status: ${entry.status}`,
    `Created: ${entry.createdAt}`,
    "",
    "Message:",
    entry.message,
  ].filter(Boolean);

  return lines.join("\n");
};

const buildHtmlSummary = (entry) => {
  const fields = [
    ["Reference ID", entry.referenceId],
    ["Source", entry.source],
    ["Name", entry.name],
    ["Email", entry.email],
    ["Phone", entry.phone],
    ["Company", entry.company],
    ["Subject", entry.subject || entry.projectType || "Message"],
    ["Project Type", entry.projectType],
    ["Budget", entry.budget],
    ["Timeline", entry.timeline],
    ["Status", entry.status],
    ["Created", entry.createdAt],
  ].filter(([, value]) => value);

  return `
    <div style="font-family:Inter,Arial,sans-serif;color:#0f172a;line-height:1.6;">
      <h2 style="margin:0 0 16px;">New portfolio message</h2>
      <table style="border-collapse:collapse;width:100%;max-width:720px;">
        <tbody>
          ${fields
            .map(
              ([label, value]) => `
                <tr>
                  <td style="padding:8px 12px;border:1px solid #cbd5e1;font-weight:700;background:#f8fafc;">${label}</td>
                  <td style="padding:8px 12px;border:1px solid #cbd5e1;">${escapeHtml(value)}</td>
                </tr>
              `
            )
            .join("")}
        </tbody>
      </table>
      <div style="margin-top:18px;padding:16px;border:1px solid #cbd5e1;border-radius:16px;background:#f8fafc;">
        <p style="margin:0 0 10px;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#475569;">Message</p>
        <p style="margin:0;white-space:pre-wrap;">${escapeHtml(entry.message)}</p>
      </div>
    </div>
  `;
};

let transporterPromise = null;

// Values pasted into the hosting settings often bring quotes or spaces along. Google also shows app
// passwords in groups of four with spaces, which are not part of the password.
const readSetting = (name) => (process.env[name] || "").replace(/[\s"']/g, "");

// Says what looks wrong with the Gmail settings without writing their values to the log.
const describeLoginProblem = () => {
  const problems = [];
  if (!/^[^@]+@[^@]+\.[^@]+$/.test(readSetting("EMAIL_USER"))) problems.push("EMAIL_USER is not a full email address");
  if (!/^[a-z]{16}$/i.test(readSetting("EMAIL_APP_PASSWORD"))) problems.push("EMAIL_APP_PASSWORD is not a 16-letter Google app password");
  return problems.join("; ") || "both settings have the right format, so the app password was revoked or belongs to a different account than EMAIL_USER";
};

// Adds that hint to the log when Gmail refuses the login, then lets the caller handle the error.
const sendMail = async (transporter, mail) => {
  try {
    return await transporter.sendMail(mail);
  } catch (error) {
    if (error.code === "EAUTH") console.error("[email] Gmail refused the login: %s.", describeLoginProblem());
    throw error;
  }
};

const getTransporter = async () => {
  const emailUser = readSetting("EMAIL_USER");
  const emailPassword = readSetting("EMAIL_APP_PASSWORD");

  if (!emailUser || !emailPassword) {
    console.info("[email] Email credentials missing. Notifications skipped.");
    return null;
  }

  if (!transporterPromise) {
    transporterPromise = Promise.resolve(
      nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: emailUser,
          pass: emailPassword,
        },
      })
    );
  }

  return transporterPromise;
};

const sendPortfolioNotification = async (entry) => {
  const transporter = await getTransporter();

  if (!transporter) {
    return { sent: false, reason: "missing_credentials" };
  }

  const emailUser = readSetting("EMAIL_USER");

  await sendMail(transporter, {
    from: `"Portfolio Website" <${emailUser}>`,
    to: emailUser,
    replyTo: entry.email,
    subject: `[Portfolio] ${entry.source === "hire-me" ? "Hire request" : "Contact message"} from ${entry.name}`,
    text: buildMessageSummary(entry),
    html: buildHtmlSummary(entry),
  });

  console.info("[email] Notification sent for %s message from %s", entry.source, entry.email);
  return { sent: true };
};

// Sent to the person who filled in the Hire Me form. It repeats nothing they typed, so the form
// cannot be used to send someone else's words to a stranger.
const sendHireConfirmation = async (entry) => {
  const transporter = await getTransporter();

  if (!transporter) {
    return { sent: false, reason: "missing_credentials" };
  }

  const emailUser = readSetting("EMAIL_USER");

  await sendMail(transporter, {
    from: `"Aditaya Kumar Mishra" <${emailUser}>`,
    to: entry.email,
    subject: `I received your request (${entry.referenceId})`,
    text: [
      "Hello,",
      "",
      "Thank you for your request. I will read it and reply within 24 hours.",
      "",
      `Your reference ID: ${entry.referenceId}`,
      "Check its status: https://aditaya-portfolio.vercel.app/hire-me#track",
      "",
      "If you did not send this request, you can ignore this email.",
      "",
      "Aditaya Kumar Mishra",
    ].join("\n"),
  });

  return { sent: true };
};

module.exports = {
  sendHireConfirmation,
  sendPortfolioNotification,
};
