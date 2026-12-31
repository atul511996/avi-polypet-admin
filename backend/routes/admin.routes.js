const express = require('express');
const { requireAuth } = require('../middleware/auth.middleware');
const { handleUpload } = require('../middleware/upload.middleware');
const {
  listAdminProducts,
  getAdminProduct,
  createProduct,
  updateProduct,
  updateProductStatus,
  deleteProduct,
  uploadImages,
  deleteImage,
  dashboardStats,
} = require('../controllers/product.controller');
const {
  createCategory,
  updateCategory,
  deleteCategory,
  listCategories,
} = require('../controllers/category.controller');
const { updateSettings } = require('../controllers/settings.controller');
const { listEnquiries } = require('../controllers/enquiry.controller');

const router = express.Router();

router.use(requireAuth);

router.get('/dashboard', dashboardStats);

router.get('/products', listAdminProducts);
router.get('/products/:id', getAdminProduct);
router.post('/products', createProduct);
router.put('/products/:id', updateProduct);
router.patch('/products/:id/status', updateProductStatus);
router.delete('/products/:id', deleteProduct);
router.post('/products/:id/images', handleUpload, uploadImages);
router.delete('/products/:id/images/:imageId', deleteImage);

router.get('/categories', listCategories);
router.post('/categories', createCategory);
router.put('/categories/:id', updateCategory);
router.delete('/categories/:id', deleteCategory);

router.put('/settings', updateSettings);
router.get('/enquiries', listEnquiries);

module.exports = router;
