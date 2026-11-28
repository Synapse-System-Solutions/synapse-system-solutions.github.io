// Server-side checks for the contact form. The browser checks too, but anyone
// can skip the browser and call the API directly, so the server decides.

export const LIMITS = { name: 100, reach: 200, message: 2000 };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_CHARS = /^[+\d\s().-]+$/;

// Arabic-Indic (٠-٩) and Persian (۰-۹) digits -> 0-9, so "٠٥٠١٢٣٤٥٦٧" counts as a phone number.
const toLatinDigits = (s) =>
  s.replace(/[٠-٩۰-۹]/g, (d) => String(d.charCodeAt(0) & 0xf));

// Single-line fields: turn line breaks and other control characters into spaces.
const oneLine = (s) => s.replace(/[\u0000-\u001F\u007F]+/g, " ").trim();
// The message keeps its line breaks but loses other control characters.
const multiLine = (s) => s.replace(/[\u0000-\u0009\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();

const text = (value) => (typeof value === "string" ? value : "");

export function validateSubmission(input) {
  const data = input && typeof input === "object" ? input : {};
  const name = oneLine(text(data.name));
  const reach = toLatinDigits(oneLine(text(data.reach)));
  const message = multiLine(text(data.message));
  const lang = data.lang === "ar" ? "ar" : "en";

  const errors = {};

  if (!name) errors.name = "required";
  else if (name.length > LIMITS.name) errors.name = "too_long";

  let reachType = null;
  if (!reach) errors.reach = "required";
  else if (reach.length > LIMITS.reach) errors.reach = "too_long";
  else if (EMAIL.test(reach)) reachType = "email";
  else if (PHONE_CHARS.test(reach) && countDigits(reach) >= 7 && countDigits(reach) <= 15) reachType = "phone";
  else errors.reach = "invalid";

  if (message.length > LIMITS.message) errors.message = "too_long";

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true, value: { name, reach, reachType, message, lang } };
}

function countDigits(s) {
  return s.replace(/\D/g, "").length;
}
