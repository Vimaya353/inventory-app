const db = require("../db/queries");

exports.categoryList = async (req, res) => {
  const categories = await db.getAllCategories();
  res.render("categories/index", { title: "Categories", categories });
};

exports.categoryDetail = async (req, res, next) => {
  const id = Number.parseInt(req.params.id, 10);
  if (Number.isNaN(id)) return next(); // not a number → falls through to 404

  const category = await db.getCategoryById(id);
  if (!category) return next(); // no such category → 404

  const items = await db.getItemsByCategory(id);
  res.render("categories/show", { title: category.name, category, items });
};


const { body, validationResult } = require("express-validator");

const validateCategory = [
  body("name")
    .trim()
    .notEmpty().withMessage("Name is required.")
    .isLength({ max: 100 }).withMessage("Name must be 100 characters or less."),
  body("description")
    .trim()
    .isLength({ max: 500 }).withMessage("Description must be 500 characters or less."),
];

exports.categoryCreateGet = (req, res) => {
  res.render("categories/form", { title: "New Category", category: {}, errors: [] });
};

exports.categoryCreatePost = [
  validateCategory,
  async (req, res) => {
    const { name, description } = req.body;
    const errors = validationResult(req).array();

    if (!errors.length && (await db.categoryNameExists(name))) {
      errors.push({ msg: "A category with that name already exists." });
    }

    if (errors.length) {
      return res.status(400).render("categories/form", {
        title: "New Category",
        category: { name, description },
        errors,
      });
    }

    const id = await db.insertCategory(name, description);
    res.redirect(`/categories/${id}`);
  },
];

exports.categoryUpdateGet = async (req, res, next) => {
  const id = Number.parseInt(req.params.id, 10);
  if (Number.isNaN(id)) return next();

  const category = await db.getCategoryById(id);
  if (!category) return next();

  res.render("categories/form", { title: "Edit Category", category, errors: [] });
};

exports.categoryUpdatePost = [
  validateCategory,
  async (req, res, next) => {
    const id = Number.parseInt(req.params.id, 10);
    if (Number.isNaN(id)) return next();

    const { name, description } = req.body;
    const errors = validationResult(req).array();

    if (!errors.length && (await db.categoryNameExists(name, id))) {
      errors.push({ msg: "A category with that name already exists." });
    }

    if (errors.length) {
      return res.status(400).render("categories/form", {
        title: "Edit Category",
        category: { id, name, description },
        errors,
      });
    }

    await db.updateCategory(id, name, description);
    res.redirect(`/categories/${id}`);
  },
];


exports.categoryDeletePost = async (req, res, next) => {
  const id = Number.parseInt(req.params.id, 10);
  if (Number.isNaN(id)) return next();

  const category = await db.getCategoryById(id);
  if (!category) return next();

  const items = await db.getItemsByCategory(id);
  if (items.length > 0) {
    return res.status(409).render("categories/show", {
      title: category.name,
      category,
      items,
      error: `Can't delete "${category.name}" while it still has ${items.length} item(s). Move or delete them first.`,
    });
  }

  await db.deleteCategory(id);
  res.redirect("/categories");
};