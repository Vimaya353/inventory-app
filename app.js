require("dotenv").config();
const express = require("express");
const path = require("node:path");

const categoryRouter = require("./routes/categoryRouter");
const itemRouter = require("./routes/itemRouter");
const brandRouter = require("./routes/brandRouter");

const app = express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Makes the current URL available in every view (used to highlight the nav)
app.use((req, res, next) => {
  res.locals.currentPath = req.path;
  next();
});

// ---------- Routes ----------
app.get("/", (req, res) => res.redirect("/categories"));
app.use("/categories", categoryRouter);
app.use("/items", itemRouter);
app.use("/brands", brandRouter);

// ---------- 404 (must stay below the routes) ----------
app.use((req, res) => {
  res.status(404).render("404", { title: "Not Found" });
});

// ---------- Error handler (4 arguments) ----------
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render("error", { title: "Server Error" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Listening on port ${PORT}`));