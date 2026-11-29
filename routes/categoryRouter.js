const {Router} = require("express");
const controller = require("../controllers/categoryController");
const requireAdmin = require("../middleware/requireAdmin");

const router  = Router();

router.get("/", controller.categoryList);
router.get("/new",controller.categoryCreateGet);
router.post("/",controller.categoryCreatePost);
router.get("/:id",controller.categoryDetail);
router.get("/:id/edit",controller.categoryUpdateGet);
router.post("/:id/update", requireAdmin, controller.categoryUpdatePost);
router.post("/:id/delete", requireAdmin, controller.categoryDeletePost);

module.exports = router;