const {
  routineCreate,
  routineList,
  addProductsToRoutine,
  singleRoutine,
} = require("../controllers/routineController");

const router = require("express").Router();

router.route("/create").post(routineCreate);
router.route("/list").get(routineList);
router.route("/single/:id").get(singleRoutine);
router.route("/addProduct/:id").post(addProductsToRoutine);

module.exports = router;
