const db = require("../db/queries");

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


exports.itemCreateGet = (req,res) => res.send("TODO: item create form");
exports.itemCreatePost = (req,res) => res.send("TODO: create item");
exports.itemUpdateGet = (req,res) => res.send(`TODO: edit item ${req.params.id}`);
exports.itemUpdatePost = (req, res) => res.send(`TODO: update item ${req.params.id}`);
exports.itemDeletePost = (req, res) => res.send(`TODO: delete item ${req.params.id}`);