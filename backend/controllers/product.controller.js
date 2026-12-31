const fsp = require('fs/promises');
const { store } = require('../utils/store');
const {
  uniqueSlug,
  nextId,
  sanitizeText,
  toNumber,
  parseSpecifications,
  resolveProductImage,
  imagePublicPath,
  filenameFromPublicPath,
  httpError,
} = require('../utils/helpers');
const asyncHandler = require('../utils/asyncHandler');

function publicProduct(product) {
  return {
    ...product,
    images: Array.isArray(product.images) ? product.images : [],
  };
}

function validateProductPayload(body, { partial = false } = {}) {
  const errors = [];
  const required = ['name', 'category', 'description', 'capacity', 'material', 'shape', 'price'];

  if (!partial) {
    required.forEach((field) => {
      if (body[field] === undefined || body[field] === null || String(body[field]).trim() === '') {
        errors.push(`${field} is required`);
      }
    });
  }

  if (body.price !== undefined && (Number.isNaN(Number(body.price)) || Number(body.price) < 0)) {
    errors.push('price must be a non-negative number');
  }
  if (body.mrp !== undefined && body.mrp !== '' && (Number.isNaN(Number(body.mrp)) || Number(body.mrp) < 0)) {
    errors.push('mrp must be a non-negative number');
  }
  if (body.rating !== undefined && (Number(body.rating) < 0 || Number(body.rating) > 5 || Number.isNaN(Number(body.rating)))) {
    errors.push('rating must be between 0 and 5');
  }
  if (
    body.minimumOrderQuantity !== undefined &&
    (Number.isNaN(Number(body.minimumOrderQuantity)) || Number(body.minimumOrderQuantity) < 1)
  ) {
    errors.push('minimumOrderQuantity must be at least 1');
  }
  if (body.status && !['ACTIVE', 'DISABLED'].includes(String(body.status).toUpperCase())) {
    errors.push('status must be ACTIVE or DISABLED');
  }

  if (errors.length) {
    throw httpError(400, errors.join('. '));
  }
}

function buildProductFields(body, existing = {}) {
  const name = body.name !== undefined ? sanitizeText(body.name, 120) : existing.name;
  const capacity = body.capacity !== undefined ? sanitizeText(body.capacity, 40) : existing.capacity;
  const shape = body.shape !== undefined ? sanitizeText(body.shape, 40) : existing.shape;
  const material = body.material !== undefined ? sanitizeText(body.material, 80) : existing.material;
  const neckSize = body.neckSize !== undefined ? sanitizeText(body.neckSize, 40) : existing.neckSize;
  const color = body.color !== undefined ? sanitizeText(body.color, 40) : existing.color;
  const specifications = {
    capacity,
    material,
    shape,
    neckSize,
    color,
    ...parseSpecifications(body.specifications !== undefined ? body.specifications : existing.specifications),
  };

  return {
    name,
    category: body.category !== undefined ? sanitizeText(body.category, 80) : existing.category,
    description: body.description !== undefined ? sanitizeText(body.description, 2000) : existing.description,
    capacity,
    material,
    shape,
    neckSize,
    color,
    price: body.price !== undefined ? toNumber(body.price) : existing.price,
    mrp: body.mrp !== undefined && body.mrp !== '' ? toNumber(body.mrp) : existing.mrp,
    rating: body.rating !== undefined ? Math.min(5, Math.max(0, toNumber(body.rating))) : existing.rating,
    minimumOrderQuantity:
      body.minimumOrderQuantity !== undefined
        ? Math.max(1, Math.round(toNumber(body.minimumOrderQuantity, 1)))
        : existing.minimumOrderQuantity,
    specifications,
    featured:
      body.featured !== undefined
        ? body.featured === true || body.featured === 'true' || body.featured === 'Yes'
        : existing.featured,
    status:
      body.status !== undefined ? String(body.status).toUpperCase() : existing.status || 'ACTIVE',
    demoPricing: body.demoPricing !== undefined ? Boolean(body.demoPricing) : existing.demoPricing ?? true,
  };
}

async function unlinkImages(imagePaths) {
  await Promise.all(
    (imagePaths || []).map(async (imagePath) => {
      try {
        const filename = filenameFromPublicPath(imagePath);
        const resolved = resolveProductImage(filename);
        await fsp.unlink(resolved);
      } catch (error) {
        if (error.code !== 'ENOENT') {
          console.error('Failed to delete image', imagePath, error.message);
        }
      }
    })
  );
}

const listPublicProducts = asyncHandler(async (req, res) => {
  const products = await store.readProducts();
  const search = sanitizeText(req.query.search, 80).toLowerCase();
  const category = sanitizeText(req.query.category, 80);
  const sort = sanitizeText(req.query.sort, 20);

  let result = products.filter((item) => item.status === 'ACTIVE');

  if (category) {
    result = result.filter((item) => item.category === category);
  }
  if (search) {
    result = result.filter((item) =>
      [item.name, item.category, item.capacity, item.material, item.description]
        .join(' ')
        .toLowerCase()
        .includes(search)
    );
  }
  if (sort === 'price-asc') result.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') result.sort((a, b) => b.price - a.price);
  if (sort === 'name') result.sort((a, b) => a.name.localeCompare(b.name));

  res.json({ success: true, data: result.map(publicProduct) });
});

const listFeaturedProducts = asyncHandler(async (_req, res) => {
  const products = await store.readProducts();
  const featured = products.filter((item) => item.status === 'ACTIVE' && item.featured);
  res.json({ success: true, data: featured.map(publicProduct) });
});

const getPublicProduct = asyncHandler(async (req, res) => {
  const products = await store.readProducts();
  const product = products.find((item) => item.slug === req.params.slug && item.status === 'ACTIVE');
  if (!product) throw httpError(404, 'Product not found');
  res.json({ success: true, data: publicProduct(product) });
});

const listAdminProducts = asyncHandler(async (req, res) => {
  const products = await store.readProducts();
  const search = sanitizeText(req.query.search, 80).toLowerCase();
  const category = sanitizeText(req.query.category, 80);
  const status = sanitizeText(req.query.status, 20).toUpperCase();
  const sort = sanitizeText(req.query.sort, 20);
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 10));

  let result = [...products];
  if (category) result = result.filter((item) => item.category === category);
  if (status) result = result.filter((item) => item.status === status);
  if (search) {
    result = result.filter((item) =>
      [item.name, item.id, item.category, item.capacity, item.slug].join(' ').toLowerCase().includes(search)
    );
  }
  if (sort === 'price-asc') result.sort((a, b) => a.price - b.price);
  else if (sort === 'price-desc') result.sort((a, b) => b.price - a.price);
  else result.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));

  const total = result.length;
  const start = (page - 1) * limit;
  const data = result.slice(start, start + limit);

  res.json({
    success: true,
    data,
    pagination: {
      page,
      limit,
      total,
      pages: Math.max(1, Math.ceil(total / limit)),
    },
  });
});

const getAdminProduct = asyncHandler(async (req, res) => {
  const products = await store.readProducts();
  const product = products.find((item) => item.id === req.params.id);
  if (!product) throw httpError(404, 'Product not found');
  res.json({ success: true, data: product });
});

const createProduct = asyncHandler(async (req, res) => {
  validateProductPayload(req.body);
  const products = await store.readProducts();
  const fields = buildProductFields(req.body, {
    neckSize: '',
    color: 'Transparent',
    mrp: toNumber(req.body.price),
    rating: 0,
    minimumOrderQuantity: 1,
    featured: false,
    status: 'ACTIVE',
    specifications: {},
    demoPricing: true,
  });

  const created = {
    id: nextId(products, 'PET'),
    slug: uniqueSlug(`${fields.name} ${fields.capacity}`, products),
    ...fields,
    images: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  await store.updateProducts((current) => [...current, created]);
  res.status(201).json({ success: true, data: created });
});

const updateProduct = asyncHandler(async (req, res) => {
  validateProductPayload(req.body, { partial: true });
  let updated;
  await store.updateProducts((current) => {
    const index = current.findIndex((item) => item.id === req.params.id);
    if (index === -1) throw httpError(404, 'Product not found');
    const existing = current[index];
    const fields = buildProductFields(req.body, existing);
    const slugSource = req.body.slug || `${fields.name} ${fields.capacity}`;
    updated = {
      ...existing,
      ...fields,
      slug: uniqueSlug(slugSource, current, existing.id),
      images: existing.images,
      updatedAt: new Date().toISOString(),
    };
    current[index] = updated;
    return current;
  });
  res.json({ success: true, data: updated });
});

const updateProductStatus = asyncHandler(async (req, res) => {
  const status = String(req.body?.status || '').toUpperCase();
  const featured = req.body?.featured;
  if (status && !['ACTIVE', 'DISABLED'].includes(status)) {
    throw httpError(400, 'status must be ACTIVE or DISABLED');
  }
  if (!status && featured === undefined) {
    throw httpError(400, 'Provide status and/or featured');
  }

  let updated;
  await store.updateProducts((current) => {
    const index = current.findIndex((item) => item.id === req.params.id);
    if (index === -1) throw httpError(404, 'Product not found');
    updated = {
      ...current[index],
      status: status || current[index].status,
      featured:
        featured === undefined
          ? current[index].featured
          : featured === true || featured === 'true',
      updatedAt: new Date().toISOString(),
    };
    current[index] = updated;
    return current;
  });
  res.json({ success: true, data: updated });
});

const deleteProduct = asyncHandler(async (req, res) => {
  let removed;
  await store.updateProducts((current) => {
    const index = current.findIndex((item) => item.id === req.params.id);
    if (index === -1) throw httpError(404, 'Product not found');
    removed = current[index];
    current.splice(index, 1);
    return current;
  });
  await unlinkImages(removed.images);
  res.json({ success: true, message: 'Product deleted', data: { id: removed.id } });
});

const uploadImages = asyncHandler(async (req, res) => {
  const files = req.files || [];
  const uploadedPaths = files.map((file) => imagePublicPath(file.filename));

  try {
    if (!files.length) throw httpError(400, 'Please select at least one image');

    const maxImages = Number(process.env.MAX_IMAGES_PER_PRODUCT || 8);
    let updated;
    await store.updateProducts((current) => {
      const index = current.findIndex((item) => item.id === req.params.id);
      if (index === -1) throw httpError(404, 'Product not found');
      const existing = current[index];
      const nextImages = [...(existing.images || []), ...uploadedPaths];
      if (nextImages.length > maxImages) {
        throw httpError(400, `A product can have at most ${maxImages} images`);
      }
      updated = {
        ...existing,
        images: nextImages,
        updatedAt: new Date().toISOString(),
      };
      current[index] = updated;
      return current;
    });
    res.status(201).json({ success: true, data: updated });
  } catch (error) {
    await unlinkImages(uploadedPaths);
    throw error;
  }
});

const deleteImage = asyncHandler(async (req, res) => {
  const imageId = req.params.imageId;
  const filename = filenameFromPublicPath(decodeURIComponent(imageId));
  resolveProductImage(filename);

  let updated;
  let removedPath;
  await store.updateProducts((current) => {
    const index = current.findIndex((item) => item.id === req.params.id);
    if (index === -1) throw httpError(404, 'Product not found');
    const existing = current[index];
    removedPath = (existing.images || []).find((imagePath) => filenameFromPublicPath(imagePath) === filename);
    if (!removedPath) throw httpError(404, 'Image not found');
    updated = {
      ...existing,
      images: existing.images.filter((imagePath) => filenameFromPublicPath(imagePath) !== filename),
      updatedAt: new Date().toISOString(),
    };
    current[index] = updated;
    return current;
  });

  const stillUsed = (await store.readProducts()).some((product) =>
    (product.images || []).some((imagePath) => filenameFromPublicPath(imagePath) === filename)
  );
  if (!stillUsed) {
    await unlinkImages([removedPath]);
  }

  res.json({ success: true, data: updated });
});

const dashboardStats = asyncHandler(async (_req, res) => {
  const [products, categories, enquiries] = await Promise.all([
    store.readProducts(),
    store.readCategories(),
    store.readEnquiries(),
  ]);
  res.json({
    success: true,
    data: {
      totalProducts: products.length,
      activeProducts: products.filter((item) => item.status === 'ACTIVE').length,
      disabledProducts: products.filter((item) => item.status === 'DISABLED').length,
      featuredProducts: products.filter((item) => item.featured).length,
      totalCategories: categories.length,
      totalEnquiries: enquiries.length,
    },
  });
});

module.exports = {
  listPublicProducts,
  listFeaturedProducts,
  getPublicProduct,
  listAdminProducts,
  getAdminProduct,
  createProduct,
  updateProduct,
  updateProductStatus,
  deleteProduct,
  uploadImages,
  deleteImage,
  dashboardStats,
};
