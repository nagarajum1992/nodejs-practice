const path = require("path");
const express = require("express");
const rootDir = require("../utils/path");
const { getAddProduct, postAddProduct } = require("../controllers/products");
const router = express.Router();

const products = [];

router.get("/add-product", getAddProduct);

router.post("/add-product", postAddProduct);

module.exports = router;
