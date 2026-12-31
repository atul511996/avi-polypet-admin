const express = require('express');
const { rateLimit } = require('express-rate-limit');
const { createEnquiry } = require('../controllers/enquiry.controller');

const router = express.Router();

const enquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many enquiries. Please try again later.' },
});

router.post('/', enquiryLimiter, createEnquiry);

module.exports = router;
