const TOKEN_PROPERTY = "WEBHOOK_TOKEN";
const RECIPIENT = "shaisystems5@gmail.com";

function doPost(event) {
  try {
    const properties = PropertiesService.getScriptProperties();
    const expectedToken = properties.getProperty(TOKEN_PROPERTY);
    const payload = JSON.parse(event.postData.contents || "{}");

    if (!expectedToken || payload.token !== expectedToken) {
      return jsonResponse_({ ok: false, error: "unauthorized" });
    }
    const lead = payload.lead || {};
    if (!lead.id || !lead.fullName || !lead.phone) {
      return jsonResponse_({ ok: false, error: "invalid_payload" });
    }

    const isEnglish = lead.language === "en";
    const subject = isEnglish
      ? "New website lead - Shai Smart Systems"
      : "ליד חדש מהאתר - שי מערכות חכמות";
    const lines = isEnglish
      ? [
          `Name: ${lead.fullName}`,
          `Phone: ${lead.phone}`,
          `Email: ${lead.email || "-"}`,
          `Service: ${lead.service || "-"}`,
          `Message: ${lead.message || "-"}`,
          `Lead ID: ${lead.id}`,
          `Stored at: ${lead.createdAt || "-"}`,
          `Source: ${lead.sourceUrl || "-"}`
        ]
      : [
          `שם: ${lead.fullName}`,
          `טלפון: ${lead.phone}`,
          `אימייל: ${lead.email || "-"}`,
          `סוג שירות: ${lead.service || "-"}`,
          `הודעה: ${lead.message || "-"}`,
          `מזהה פנייה: ${lead.id}`,
          `נשמרה בתאריך: ${lead.createdAt || "-"}`,
          `מקור: ${lead.sourceUrl || "-"}`
        ];

    const options = {
      name: "Shai Systems Website",
      htmlBody: buildHtml_(subject, lines)
    };
    if (lead.email) options.replyTo = lead.email;

    MailApp.sendEmail(RECIPIENT, subject, lines.join("\n"), options);
    return jsonResponse_({ ok: true, leadId: lead.id });
  } catch (error) {
    return jsonResponse_({ ok: false, error: "internal_error" });
  }
}

function buildHtml_(subject, lines) {
  const escape = value => String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
  const rows = lines.map(line => `<div style="margin:0 0 10px">${escape(line)}</div>`).join("");
  return `<div dir="auto" style="font:16px Arial,sans-serif;color:#1c1c1c"><h2>${escape(subject)}</h2>${rows}</div>`;
}

function jsonResponse_(value) {
  return ContentService
    .createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
