const { body, validationResult } = require("express-validator");
const db = require("../db/queries");

const validateBrand = [
  body("name")
    .trim()
    .notEmpty().withMessage("Name is required.")
    .isLength({ max: 100 }).withMessage("Name must be 100 characters or less."),
  body("country")
    .trim()
    .isLength({ max: 100 }).withMessage("Country must be 100 characters or less."),
];


exports.brandList = async (req, res) => {
  const brands = await db.getAllBrands();
  res.render("brands/index", { title: "Brands", brands });
};

exports.brandDetail = async (req, res, next) => {
  const id = Number.parseInt(req.params.id, 10);
  if (Number.isNaN(id)) return next();

  const brand = await db.getBrandById(id);
  if (!brand) return next();

  const items = await db.getItemsByBrand(id);
  res.render("brands/show", { title: brand.name, brand, items });
};


exports.brandCreateGet = (req, res) => {
  res.render("brands/form", { title: "New Brand", brand: {}, errors: [] });
};

exports.brandCreatePost = [
  validateBrand,
  async (req, res) => {
    const { name, country } = req.body;
    const errors = validationResult(req).array();

    if (!errors.length && (await db.brandNameExists(name))) {
      errors.push({ msg: "A brand with that name already exists." });
    }

    if (errors.length) {
      return res.status(400).render("brands/form", {
        title: "New Brand",
        brand: { name, country },
        errors,
      });
    }

    const id = await db.insertBrand(name, country || null);
    res.redirect(`/brands/${id}`);
  },
];



exports.brandUpdateGet = async (req, res, next) => {
  const id = Number.parseInt(req.params.id, 10);
  if (Number.isNaN(id)) return next();

  const brand = await db.getBrandById(id);
  if (!brand) return next();

  res.render("brands/form", { title: "Edit Brand", brand, errors: [] });
};

exports.brandUpdatePost = [
  validateBrand,
  async (req, res, next) => {
    const id = Number.parseInt(req.params.id, 10);
    if (Number.isNaN(id)) return next();
    if (!(await db.getBrandById(id))) return next();

    const { name, country } = req.body;
    const errors = validationResult(req).array();

    if (!errors.length && (await db.brandNameExists(name, id))) {
      errors.push({ msg: "A brand with that name already exists." });
    }

    if (errors.length) {
      return res.status(400).render("brands/form", {
        title: "Edit Brand",
        brand: { id, name, country },
        errors,
      });
    }

    await db.updateBrand(id, name, country || null);
    res.redirect(`/brands/${id}`);
  },
];



exports.brandDeletePost = async (req, res, next) => {
  const id = Number.parseInt(req.params.id, 10);
  if (Number.isNaN(id)) return next();

  const brand = await db.getBrandById(id);
  if (!brand) return next();

  await db.deleteBrand(id); 
};

module.exports = {
  getAllCategories,
  getCategoryById,
  getItemsByCategory,
  insertCategory,
  updateCategory,
  categoryNameExists,
  getAllItems,
  getItemById,
  insertItem,
  updateItem,
  getAllBrands,
  getBrandById,
  getItemsByBrand,
  insertBrand,
  updateBrand,
  brandNameExists,
};