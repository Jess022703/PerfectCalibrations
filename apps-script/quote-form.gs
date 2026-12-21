/**
 * Perfect Calibrations — quote form backend (Google Apps Script web app).
 *
 * Lives in noel@perfectcalibrations.com. For each request sent by /api/quote it:
 *   1. saves a row in the "Quote Requests" Google Sheet (created on first use),
 *   2. emails noel@ the request (Reply goes straight to the client),
 *   3. sends the client a short confirmation.
 *
 * Setup: paste this file in the Apps Script editor, run authorize() once, then
 * Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
 * Put the /exec URL in the QUOTE_ENDPOINT environment variable on Vercel (never in this repo).
 * After changes: Deploy > Manage deployments > Edit > New version (the URL stays the same).
 */

const NOTIFY_TO = 'noel@perfectcalibrations.com';
const SHEET_TITLE = 'Perfect Calibrations - Quote Requests';
const HEADERS = ['Date', 'Name', 'Company', 'Email', 'Phone', 'Message', 'Note'];
const PHONE = '(787) 486-3112';

function doPost(e) {
  const p = (e && e.parameter) || {};
  try {
    const lead = {
      date: new Date(),
      name: clean_(p.fullName, 120),
      company: clean_(p.company, 160),
      email: clean_(p.email, 200).toLowerCase(),
      phone: clean_(p.phone, 40),
      message: String(p.message || '').trim().slice(0, 5000),
      // A filled hidden field only flags the request; browser autofill can trigger it too.
      suspicious: Boolean(p.trap)
    };
    if (!lead.name || !lead.company || !lead.message || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email)) {
      return json_({ ok: false, error: 'invalid' });
    }
    if (isRateLimited_(lead.email)) return json_({ ok: false, error: 'rate_limited' });

    saveLead_(lead);
    // The request is safe in the sheet from here on, so a mail failure must not report an error.
    try { notifyTeam_(lead); } catch (err) { console.error('Team email failed', err); }
    if (!lead.suspicious) {
      try { confirmToClient_(lead); } catch (err) { console.error('Client email failed', err); }
    }
    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'server' });
  }
}

function doGet() {
  return json_({ ok: true, service: 'Perfect Calibrations quote form' });
}

// Run once from the editor: asks for permissions and creates the sheet.
function authorize() {
  console.log(getSheet_().getParent().getUrl());
  console.log('Emails left today: ' + MailApp.getRemainingDailyQuota());
}

function getSheet_() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('SHEET_ID');
  if (id) return SpreadsheetApp.openById(id).getSheets()[0];
  const book = SpreadsheetApp.create(SHEET_TITLE);
  props.setProperty('SHEET_ID', book.getId());
  const sheet = book.getSheets()[0];
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold');
  sheet.setFrozenRows(1);
  return sheet;
}

function saveLead_(lead) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const row = [lead.date, lead.name, lead.company, lead.email, lead.phone, lead.message,
      lead.suspicious ? 'Possible spam' : ''];
    // Leading apostrophe stops a value like "=HYPERLINK(...)" from running as a formula.
    getSheet_().appendRow(row.map(v => (typeof v === 'string' && /^[=+\-@]/.test(v) ? "'" + v : v)));
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }
}

function notifyTeam_(lead) {
  MailApp.sendEmail({
    to: NOTIFY_TO,
    replyTo: lead.email,
    name: 'Perfect Calibrations Website',
    subject: (lead.suspicious ? '[Possible spam] ' : '') + 'Quote request: ' + lead.company + ' - ' + lead.name,
    body: [
      'New quote request from perfectcalibrations.com', '',
      'Name: ' + lead.name,
      'Company: ' + lead.company,
      'Email: ' + lead.email,
      'Phone: ' + (lead.phone || '-'), '',
      lead.message, '',
      'Reply to this email to answer the client directly.',
      'All requests: ' + getSheet_().getParent().getUrl()
    ].join('\n')
  });
}

// Never repeats the visitor's message, so the form cannot be used to mail text to strangers.
function confirmToClient_(lead) {
  MailApp.sendEmail({
    to: lead.email,
    replyTo: NOTIFY_TO,
    name: 'Perfect Calibrations Inc.',
    subject: 'We received your request - Perfect Calibrations Inc.',
    body: [
      'Hello,', '',
      'Thank you for contacting Perfect Calibrations. We received your request and aim to respond within one business day.',
      'If it is urgent, call us at ' + PHONE + '.', '',
      'Hola,', '',
      'Gracias por comunicarse con Perfect Calibrations. Recibimos su solicitud y procuramos responder en un día laborable.',
      'Si es urgente, llámenos al ' + PHONE + '.', '',
      'Perfect Calibrations Inc.',
      'https://perfectcalibrations.com'
    ].join('\n')
  });
}

// At most 3 requests per address every 10 minutes, and 40 in total per hour.
function isRateLimited_(email) {
  const cache = CacheService.getScriptCache();
  const over = (key, max, seconds) => {
    const count = Number(cache.get(key) || 0) + 1;
    cache.put(key, String(count), seconds);
    return count > max;
  };
  const byEmail = over('e:' + email, 3, 600);
  const total = over('all', 40, 3600);
  return byEmail || total;
}

function clean_(value, max) {
  return String(value || '').replace(/\s+/g, ' ').trim().slice(0, max);
}

function json_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
