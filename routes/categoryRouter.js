const {Router} = require("express");
const controller = require("../controllers/categoryController");

const router  = Router();

router.get("/", controller.categoryList);
router.get("/new",controller.categoryCreateGet);
router.post("/",controller.categoryCreatePost);
router.get("/:id",controller.categoryDetail);
router.get("/:id/edit",controller.categoryUpdateGet);
router.post("/:update",controller.categoryUpdatePost);
router.post("/:id/delete",controller.categoryDeletePost);

module.exports = router;