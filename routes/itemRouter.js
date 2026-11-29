const {Router} = require("express");
const controller = require("../controllers/itemController");

const router = Router();

router.get("/", controller.itemList);
router.get("/new", controller.itemCreateGet);   // before /:id
router.post("/", controller.itemCreatePost);
router.get("/:id", controller.itemDetail);
router.get("/:id/edit", controller.itemUpdateGet);
router.post("/:id/update", controller.itemUpdatePost);
router.post("/:id/delete", controller.itemDeletePost);

module.exports = router;