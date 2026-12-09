export function openWhatsAppMessage(phone, message) {
  const digits = String(phone || '').replace(/\D/g, '');
  const formatted = digits.length === 10 ? `91${digits}` : digits || '919820011223';
  const url = `https://wa.me/${formatted}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

export function openGmailCompose(email, subject, body) {
  const to = encodeURIComponent(email || '');
  const sub = encodeURIComponent(subject || 'TIBE Allianz ERP Update');
  const txt = encodeURIComponent(body || '');
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${sub}&body=${txt}`;
  window.open(gmailUrl, '_blank', 'noopener,noreferrer');
}