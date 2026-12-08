const express = require("express");
const { body } = require("express-validator");
const router = express.Router();

const auth = require("../middleware/auth");
const role = require("../middleware/roles");
const regex = require("../constants/regex");

// Loading Controllers
const {
  getAdmin,
  getAdminById,
  createAdmin,
  getAdminList,
  updateAdmin,
  getAdminSupportAvailability,

  //csv
  getCustomers,
  getOrderCustomersDemand,
  advanceCase,
  getOrderCustomersDetails,
  getProducts,
  getProductsFromMerchant,
  moveStock,
  getOrderProductsCount,
  //change fields
  changeField,
} = require("../controllers/adminController");

//get csv file
router.route("/csv/orders").get(getOrderCustomersDemand);
router.route("/csv/customers").get(getCustomers);
router.route("/csv/advance").get(advanceCase);
router.route("/csv/detail").get(getOrderCustomersDetails);
router.route("/movestock").get(moveStock);
router.route("/csv/products").get(getProducts);
router.route("/csv/productcount").get(getOrderProductsCount);

router.route("/changefield").get(changeField);
// router.route("/csv/merchantproducts/:id").get(getProductsFromMerchant);

router
  .route("/list")
  .get(auth, role.checkRole(role.ROLES.SuperAdmin), getAdminList);

router
  .route("/")
  .post(
    auth,
    role.checkRole(role.ROLES.SuperAdmin),
    // VALIDATION PENDING
    createAdmin
  )
  .get(auth, role.checkRole(role.ROLES.Admin, role.ROLES.SuperAdmin), getAdmin);

router
  .route("/:id")
  .get(auth, role.checkRole(role.ROLES.SuperAdmin), getAdminById)
  .put(
    auth,
    role.checkRole(role.ROLES.Admin),
    [
      body("chatAvailability")
        .isBoolean()
        .withMessage("chatAvailability is Invalid")
        .optional(),
      body("callAvailability")
        .isBoolean()
        .withMessage("callAvailability is Invalid")
        .optional(),
    ],
    updateAdmin
  );
router.route("/support/availability").get(getAdminSupportAvailability);

module.exports = router;
