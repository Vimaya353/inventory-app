const { Router } = require("express");
const controller = require("../controllers/brandController");
const requireAdmin = require("../middleware/requireAdmin");

const router = Router();

router.get("/", controller.brandList);
router.get("/new", controller.brandCreateGet); 
router.post("/", controller.brandCreatePost);
router.get("/:id", controller.brandDetail);
router.get("/:id/edit", controller.brandUpdateGet);
router.post("/:id/update",requireAdmin, controller.brandUpdatePost);
router.post("/:id/delete",requireAdmin, controller.brandDeletePost);

module.exports = router;