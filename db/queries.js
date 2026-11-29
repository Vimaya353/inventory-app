const pool = require("./pool");

async function getAllCategories() {
  const { rows } = await pool.query(`
    SELECT c.id, c.name, c.description, COUNT(i.id)::int AS item_count
    FROM categories c
    LEFT JOIN items i ON i.category_id = c.id
    GROUP BY c.id
    ORDER BY c.name
  `);
  return rows;
}

async function getCategoryById(id) {
  const { rows } = await pool.query(
    "SELECT * FROM categories WHERE id = $1",
    [id]
  );
  return rows[0]; 
}

async function getItemsByCategory(categoryId) {
  const { rows } = await pool.query(
    `SELECT i.id, i.name, i.price, i.quantity, b.name AS brand_name
     FROM items i
     LEFT JOIN brands b ON b.id = i.brand_id
     WHERE i.category_id = $1
     ORDER BY i.name`,
    [categoryId]
  );
  return rows;
}

async function getAllItems() {
  const { rows } = await pool.query(`
    SELECT i.id, i.name, i.price, i.quantity,
           c.name AS category_name, b.name AS brand_name
    FROM items i
    JOIN categories c ON c.id = i.category_id
    LEFT JOIN brands b ON b.id = i.brand_id
    ORDER BY i.name
  `);
  return rows;
}

async function getItemById(id) {
  const { rows } = await pool.query(
    `SELECT i.*, c.name AS category_name, b.name AS brand_name
     FROM items i
     JOIN categories c ON c.id = i.category_id
     LEFT JOIN brands b ON b.id = i.brand_id
     WHERE i.id = $1`,
    [id]
  );
  return rows[0];
}

async function insertCategory(name, description) {
  const { rows } = await pool.query(
    "INSERT INTO categories (name, description) VALUES ($1, $2) RETURNING id",
    [name, description]
  );
  return rows[0].id;
}

async function updateCategory(id, name, description) {
  await pool.query(
    "UPDATE categories SET name = $1, description = $2 WHERE id = $3",
    [name, description, id]
  );
}

async function categoryNameExists(name, excludeId = null) {
  const { rows } = await pool.query(
    "SELECT 1 FROM categories WHERE LOWER(name) = LOWER($1) AND id <> COALESCE($2, -1)",
    [name, excludeId]
  );
  return rows.length > 0;
}

async function getAllBrands() {
  const { rows } = await pool.query(`
    SELECT b.id, b.name, b.country, COUNT(i.id)::int AS item_count
    FROM brands b
    LEFT JOIN items i ON i.brand_id = b.id
    GROUP BY b.id
    ORDER BY b.name
  `);
  return rows;
}

async function insertItem(name, description, price, quantity, categoryId, brandId) {
  const { rows } = await pool.query(
    `INSERT INTO items (name, description, price, quantity, category_id, brand_id)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING id`,
    [name, description, price, quantity, categoryId, brandId]
  );
  return rows[0].id;
}

async function updateItem(id, name, description, price, quantity, categoryId, brandId) {
  await pool.query(
    `UPDATE items
     SET name = $1, description = $2, price = $3, quantity = $4,
         category_id = $5, brand_id = $6
     WHERE id = $7`,
    [name, description, price, quantity, categoryId, brandId, id]
  );
}

async function insertBrand(name, country) {
  const { rows } = await pool.query(
    "INSERT INTO brands (name, country) VALUES ($1, $2) RETURNING id",
    [name, country]
  );
  return rows[0].id;
}

async function updateBrand(id, name, country) {
  await pool.query(
    "UPDATE brands SET name = $1, country = $2 WHERE id = $3",
    [name, country, id]
  );
}

async function brandNameExists(name, excludeId = null) {
  const { rows } = await pool.query(
    "SELECT 1 FROM brands WHERE LOWER(name) = LOWER($1) AND id <> COALESCE($2, -1)",
    [name, excludeId]
  );
  return rows.length > 0;
}

async function deleteItem(id) {
  await pool.query("DELETE FROM items WHERE id = $1", [id]);
}

async function deleteCategory(id) {
  await pool.query("DELETE FROM categories WHERE id = $1", [id]);
}

async function deleteBrand(id) {
  await pool.query("DELETE FROM brands WHERE id = $1", [id]);
}


module.exports = {
  getAllCategories,
  getCategoryById,
  getItemsByCategory,
  getAllItems,
  getItemById,
  insertCategory,
  updateCategory,
  categoryNameExists,
  getAllBrands,
  insertItem,
  updateItem,
  insertBrand,
  updateBrand,
  brandNameExists,
  deleteItem,
  deleteCategory,
  deleteBrand
};