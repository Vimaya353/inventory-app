const {Router} = require("express");
const controller = require("../controllers/itemController");
const requireAdmin = require("../middleware/requireAdmin");

const router = Router();

router.get("/", controller.itemList);
router.get("/new", controller.itemCreateGet);   // before /:id
router.post("/", controller.itemCreatePost);
router.get("/:id", controller.itemDetail);
router.get("/:id/edit", controller.itemUpdateGet);
router.post("/:id/update",requireAdmin, controller.itemUpdatePost);
router.post("/:id/delete",requireAdmin, controller.itemDeletePost);

module.exports = router;