\
/**
 * IM GINESH AZ order email endpoint.
 * Deploy this file as a Google Apps Script Web App.
 */
const OWNER_EMAIL = "zgk.business@gmail.com";

function doPost(e) {
  try {
    const p = (e && e.parameter) || {};

    // Quietly ignore automated form spam.
    if (p.website) {
      return json_({ ok: true });
    }

    const name = clean_(p.name, 80);
    const customerEmail = clean_(p.email, 120);
    const orderType = clean_(p.orderType, 100);
    const format = clean_(p.format, 80);
    const budget = clean_(p.budget, 100);
    const deadline = clean_(p.deadline, 100);
    const details = clean_(p.details, 2500);

    if (!name || !customerEmail || !orderType || !details ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
      return json_({ ok: false, error: "Please complete all required fields." });
    }

    const subject = "New order request — IM GINESH AZ";
    const body = [
      "A new order request was submitted on your website.",
      "",
      "Name: " + name,
      "Customer email: " + customerEmail,
      "Order type: " + orderType,
      "Video format: " + (format || "Not specified"),
      "Budget: " + (budget || "Not specified"),
      "Deadline: " + (deadline || "Not specified"),
      "",
      "Order details:",
      details
    ].join("\n");

    MailApp.sendEmail({
      to: OWNER_EMAIL,
      subject: subject,
      body: body,
      replyTo: customerEmail,
      name: "IM GINESH AZ Website"
    });

    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: "Email could not be sent. Please try again later." });
  }
}

function clean_(value, max) {
  return String(value || "").trim().slice(0, max);
}

function json_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
