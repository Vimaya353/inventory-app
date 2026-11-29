const { Router } = require("express");
const controller = require("../controllers/brandController");

const router = Router();

router.get("/", controller.brandList);
router.get("/new", controller.brandCreateGet); 
router.post("/", controller.brandCreatePost);
router.get("/:id", controller.brandDetail);
router.get("/:id/edit", controller.brandUpdateGet);
router.post("/:id/update", controller.brandUpdatePost);
router.post("/:id/delete", controller.brandDeletePost);

module.exports = router;