const Routine = require("../models/routineModal");
const Product = require("../models/productModel");

exports.routineCreate = async (req, res) => {
  const { name, type, season, products, discount } = req.body;

  try {
    let routineBody = new Routine({
      name,
      type,
      season,
      products,
      discount,
    });
    let routine = await routineBody.save();

    return res.status(200).json({ message: "routine added" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error while creating routine." });
  }
};

exports.routineList = async (req, res) => {
  try {
    let routines = await Routine.find();
    res.json(routines);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error while listing routine." });
  }
};

exports.singleRoutine = async (req, res) => {
  const id = req.params.id;

  try {
    let routine = await Routine.findById({ _id: id });
    res.json(routine);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error while finding routine." });
  }
};

exports.addProductsToRoutine = async (req, res) => {
  try {
    const { id } = req.params;
    const { productName, productId } = req.body;

    console.log("ID->", req.params);
    console.log("BODY->", req.body);
    const routine = await Routine.findById(id);

    if (!routine) {
      return res.status(404).json({ message: "Routine not found" });
    }
    routine.products.push(productName);

    await routine.save();

    let product = await Product.findOne({ _id: productId });

    product.routine = id;
    await product.save();

    return res
      .status(200)
      .json({ message: "Product added to routine", routine });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
