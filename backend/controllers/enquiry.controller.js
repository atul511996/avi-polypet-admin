const { store } = require('../utils/store');
const { sanitizeText, httpError } = require('../utils/helpers');
const asyncHandler = require('../utils/asyncHandler');

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isPhone(value) {
  return /^[0-9+\-\s()]{8,20}$/.test(value);
}

const createEnquiry = asyncHandler(async (req, res) => {
  const name = sanitizeText(req.body?.name, 80);
  const phone = sanitizeText(req.body?.phone, 20);
  const email = sanitizeText(req.body?.email, 120);
  const company = sanitizeText(req.body?.company, 120);
  const product = sanitizeText(req.body?.product, 120);
  const message = sanitizeText(req.body?.message, 2000);

  if (!name || !phone || !email || !message) {
    throw httpError(400, 'Name, phone, email, and message are required');
  }
  if (!isEmail(email)) throw httpError(400, 'Please enter a valid email address');
  if (!isPhone(phone)) throw httpError(400, 'Please enter a valid phone number');

  const enquiry = {
    id: `ENQ${Date.now()}`,
    name,
    phone,
    email,
    company,
    product,
    message,
    status: 'NEW',
    createdAt: new Date().toISOString(),
  };

  await store.updateEnquiries((current) => [enquiry, ...current]);
  res.status(201).json({
    success: true,
    message: 'Enquiry submitted successfully',
    data: { id: enquiry.id },
  });
});

const listEnquiries = asyncHandler(async (_req, res) => {
  const enquiries = await store.readEnquiries();
  res.json({ success: true, data: enquiries });
});

module.exports = {
  createEnquiry,
  listEnquiries,
};
