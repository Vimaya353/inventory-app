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


exports.categoryCreateGet = (req,res) => res.send("TODO: category form");
exports.categoryCreatePost = (req,res) => res.send("TODO: create category");
exports.categoryUpdateGet = (req,res) => res.send("TODO: edit form");
exports.categoryUpdatePost = (req,res) => res.send("TODO: update category");
exports.categoryDeletePost = (req,res) => res.send("TODO: delete category");