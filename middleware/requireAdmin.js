const crypto = require("node:crypto");

function safeEqual(a, b) {
  const hashA = crypto.createHash("sha256").update(String(a)).digest();
  const hashB = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

module.exports = function requireAdmin(req, res, next) {
  const expected = process.env.ADMIN_PASSWORD;
  const given = req.body.admin_password;

  
  if (!expected || !given || !safeEqual(given, expected)) {
    return res.status(403).render("forbidden", { title: "Access Denied" });
  }

  next();
};