const { createHireReference, createMessage, findHireRequest } = require("./_lib/messages");
const { sendHireConfirmation, sendPortfolioNotification } = require("./_lib/email");
const { enforceRateLimit } = require("./_lib/rateLimit");
const { sanitizeErrorMessage, sendJson } = require("./_lib/response");
const { getIpAddress, parseBody } = require("./_lib/request");

// Longest value stored for each field. The message holds the whole brief.
const FIELD_LIMITS = {
  name: 120,
  email: 200,
  phone: 40,
  company: 160,
  subject: 200,
  projectType: 300,
  budget: 120,
  timeline: 120,
  message: 8000,
};

// What a visitor sees for each status set in the admin dashboard.
const STAGES = { new: "Received", read: "Being reviewed", replied: "Replied", archived: "Closed" };

const cleanText = (value, limit) => (typeof value === "string" ? value.trim().slice(0, limit) : "");

const cleanHirePayload = (body) =>
  Object.fromEntries(Object.entries(FIELD_LIMITS).map(([field, limit]) => [field, cleanText(body[field], limit)]));

const validateHirePayload = (payload) => {
  if (!payload.name) return "Name is required.";
  if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(payload.email)) return "A valid email is required.";
  if (!payload.projectType) return "Project type is required.";
  if (!payload.budget) return "Budget is required.";
  if (!payload.timeline) return "Timeline is required.";
  if (!payload.message) return "Message is required.";
  return "";
};

const handleTrack = async (req, res, body) => {
  if (enforceRateLimit(req, res, { keyPrefix: "hire-track", max: 10, windowMs: 60 * 1000 })) return undefined;

  const entry = await findHireRequest(cleanText(body.referenceId, 40), cleanText(body.email, 200));
  if (!entry) {
    // The same answer for a wrong ID and a wrong email, so neither can be guessed from it.
    return sendJson(res, 404, { success: false, message: "No request matches that reference ID and email." });
  }

  return sendJson(res, 200, {
    success: true,
    request: { subject: entry.subject || entry.projectType, stage: STAGES[entry.status] || STAGES.new, createdAt: entry.createdAt },
  });
};

module.exports = async (req, res) => {
  try {
    if (req.method !== "POST") {
      return sendJson(res, 405, { success: false, message: "Method not allowed." });
    }

    const body = parseBody(req.body);
    if (body.action === "track") return await handleTrack(req, res, body);

    if (enforceRateLimit(req, res, { keyPrefix: "hire-form", max: 6, windowMs: 60 * 1000 })) {
      return undefined;
    }

    const referenceId = createHireReference();

    // Only bots fill the hidden "website" field. Answer as usual, but store and send nothing.
    if (cleanText(body.website, 200)) {
      return sendJson(res, 200, { success: true, message: "Message saved", referenceId, confirmationSent: false });
    }

    const payload = cleanHirePayload(body);
    const errorMessage = validateHirePayload(payload);

    if (errorMessage) {
      return sendJson(res, 400, { success: false, message: errorMessage });
    }

    const entry = await createMessage("hire", {
      ...payload,
      referenceId,
      subject: payload.subject || payload.projectType,
      userAgent: req.headers["user-agent"] || "",
      ipAddress: getIpAddress(req),
    });

    // The request is already saved, so a mail problem must not turn into an error for the visitor.
    const [notification, confirmation] = await Promise.allSettled([sendPortfolioNotification(entry), sendHireConfirmation(entry)]);
    [notification, confirmation].forEach((result) => {
      if (result.status === "rejected") console.error("[api/hire] Email failed:", result.reason?.message);
    });

    return sendJson(res, 200, {
      success: true,
      message: "Message saved",
      referenceId,
      confirmationSent: confirmation.status === "fulfilled" && confirmation.value.sent,
    });
  } catch (error) {
    console.error("[api/hire] Request failed:", error.message);
    return sendJson(res, error.statusCode || 500, {
      success: false,
      message: sanitizeErrorMessage(error, "Could not save hire request."),
    });
  }
};
