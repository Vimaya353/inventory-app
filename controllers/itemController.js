
const { body, validationResult } = require("express-validator");
const db = require("../db/queries");

const validateItem = [
  body("name")
    .trim()
    .notEmpty().withMessage("Name is required.")
    .isLength({ max: 150 }).withMessage("Name must be 150 characters or less."),
  body("description")
    .trim()
    .isLength({ max: 1000 }).withMessage("Description must be 1000 characters or less."),
  body("price")
    .isFloat({ min: 0, max: 99999999.99 })
    .withMessage("Price must be a number between 0 and 99,999,999.99."),
  body("quantity")
    .isInt({ min: 0, max: 1000000 })
    .withMessage("Quantity must be a whole number, 0 or more."),
  body("category_id")
    .isInt().withMessage("Choose a category."),
  body("brand_id")
    .optional({ values: "falsy" })   
    .isInt().withMessage("Invalid brand."),
];


async function renderForm(res, { status = 200, title, item, errors = [] }) {
  const [categories, brands] = await Promise.all([
    db.getAllCategories(),
    db.getAllBrands(),
  ]);
  res.status(status).render("items/form", { title, item, errors, categories, brands });
}

exports.itemCreateGet = (req, res) =>
  renderForm(res, { title: "New Item", item: {} });

exports.itemCreatePost = [
  validateItem,
  async (req, res) => {
    const { name, description, price, quantity, category_id } = req.body;
    const brandId = req.body.brand_id || null; // "" becomes null
    const errors = validationResult(req).array();

    if (errors.length) {
      return renderForm(res, {
        status: 400,
        title: "New Item",
        item: { name, description, price, quantity, category_id, brand_id: brandId },
        errors,
      });
    }

    const id = await db.insertItem(name, description, price, quantity, category_id, brandId);
    res.redirect(`/items/${id}`);
  },
];

exports.itemUpdateGet = async (req, res, next) => {
  const id = Number.parseInt(req.params.id, 10);
  if (Number.isNaN(id)) return next();

  const item = await db.getItemById(id);
  if (!item) return next();

  renderForm(res, { title: "Edit Item", item });
};

exports.itemUpdatePost = [
  validateItem,
  async (req, res, next) => {
    const id = Number.parseInt(req.params.id, 10);
    if (Number.isNaN(id)) return next();
    if (!(await db.getItemById(id))) return next();

    const { name, description, price, quantity, category_id } = req.body;
    const brandId = req.body.brand_id || null;
    const errors = validationResult(req).array();

    if (errors.length) {
      return renderForm(res, {
        status: 400,
        title: "Edit Item",
        item: { id, name, description, price, quantity, category_id, brand_id: brandId },
        errors,
      });
    }

    await db.updateItem(id, name, description, price, quantity, category_id, brandId);
    res.redirect(`/items/${id}`);
  },
];
exports.itemList = async (req, res) => {
  const items = await db.getAllItems();
  res.render("items/index", { title: "All Items", items });
};

exports.itemDetail = async (req, res, next) => {
  const id = Number.parseInt(req.params.id, 10);
  if (Number.isNaN(id)) return next();

  const item = await db.getItemById(id);
  if (!item) return next();

  res.render("items/show", { title: item.name, item });
};

exports.itemDeletePost = async (req, res, next) => {
  const id = Number.parseInt(req.params.id, 10);
  if (Number.isNaN(id)) return next();

  const item = await db.getItemById(id);
  if (!item) return next();

  await db.deleteItem(id);
  res.redirect(`/categories/${item.category_id}`);
};