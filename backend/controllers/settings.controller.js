const { store } = require('../utils/store');
const { sanitizeText, httpError } = require('../utils/helpers');
const asyncHandler = require('../utils/asyncHandler');

const ALLOWED_FIELDS = [
  'companyName',
  'shortName',
  'businessType',
  'tagline',
  'location',
  'cin',
  'incorporated',
  'phone',
  'phoneRaw',
  'whatsapp',
  'email',
  'alternateEmail',
  'address',
  'businessHours',
  'mapQuery',
  'seoTitle',
  'seoDescription',
  'demoNotice',
];

const getSettings = asyncHandler(async (_req, res) => {
  const settings = await store.readSettings();
  res.json({ success: true, data: settings });
});

const updateSettings = asyncHandler(async (req, res) => {
  if (!req.body || typeof req.body !== 'object') {
    throw httpError(400, 'Settings payload is required');
  }

  const updated = await store.updateSettings((current) => {
    const next = { ...current };
    ALLOWED_FIELDS.forEach((field) => {
      if (req.body[field] !== undefined) {
        next[field] = sanitizeText(req.body[field], field === 'address' || field === 'demoNotice' ? 400 : 200);
      }
    });
    if (Array.isArray(req.body.directors)) {
      next.directors = req.body.directors.map((name) => sanitizeText(name, 80)).filter(Boolean);
    }
    return next;
  });

  res.json({ success: true, data: updated });
});

module.exports = {
  getSettings,
  updateSettings,
};
