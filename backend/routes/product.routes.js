const express = require('express');
const {
  listPublicProducts,
  listFeaturedProducts,
  getPublicProduct,
} = require('../controllers/product.controller');

const router = express.Router();

router.get('/', listPublicProducts);
router.get('/featured', listFeaturedProducts);
router.get('/:slug', getPublicProduct);

module.exports = router;
