const { store } = require('../utils/store');
const { uniqueSlug, nextId, sanitizeText, httpError } = require('../utils/helpers');
const asyncHandler = require('../utils/asyncHandler');

const listCategories = asyncHandler(async (_req, res) => {
  const categories = await store.readCategories();
  res.json({ success: true, data: categories });
});

const createCategory = asyncHandler(async (req, res) => {
  const name = sanitizeText(req.body?.name, 80);
  if (!name) throw httpError(400, 'Category name is required');

  const categories = await store.readCategories();
  if (categories.some((item) => item.name.toLowerCase() === name.toLowerCase())) {
    throw httpError(400, 'Category already exists');
  }

  const created = {
    id: nextId(categories, 'CAT'),
    name,
    slug: uniqueSlug(name, categories),
    description: sanitizeText(req.body?.description, 300),
    image: sanitizeText(req.body?.image, 200),
  };

  await store.updateCategories((current) => [...current, created]);
  res.status(201).json({ success: true, data: created });
});

const updateCategory = asyncHandler(async (req, res) => {
  let updated;
  await store.updateCategories((current) => {
    const index = current.findIndex((item) => item.id === req.params.id);
    if (index === -1) throw httpError(404, 'Category not found');
    const name = req.body?.name !== undefined ? sanitizeText(req.body.name, 80) : current[index].name;
    if (!name) throw httpError(400, 'Category name is required');
    updated = {
      ...current[index],
      name,
      slug: uniqueSlug(name, current, current[index].id),
      description:
        req.body?.description !== undefined
          ? sanitizeText(req.body.description, 300)
          : current[index].description,
      image: req.body?.image !== undefined ? sanitizeText(req.body.image, 200) : current[index].image,
    };
    current[index] = updated;
    return current;
  });
  res.json({ success: true, data: updated });
});

const deleteCategory = asyncHandler(async (req, res) => {
  const products = await store.readProducts();
  const categories = await store.readCategories();
  const category = categories.find((item) => item.id === req.params.id);
  if (!category) throw httpError(404, 'Category not found');
  if (products.some((product) => product.category === category.name)) {
    throw httpError(400, 'Cannot delete a category that is assigned to products');
  }
  await store.updateCategories((current) => current.filter((item) => item.id !== req.params.id));
  res.json({ success: true, message: 'Category deleted' });
});

module.exports = {
  listCategories,
  createCategory,
  updateCategory,
  deleteCategory,
};
