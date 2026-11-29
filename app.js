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


app.get("/", (req, res) => res.redirect("/categories"));
app.use("/categories", categoryRouter);
app.use("/items", itemRouter);
app.use("/brands", brandRouter);


app.use((req, res) => {
  res.status(404).render("404", { title: "Not Found" });
});


app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render("error", { title: "Server Error" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Listening on port ${PORT}`));