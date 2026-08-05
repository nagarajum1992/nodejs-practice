const Cart = require("./cart");
const executeQuery = require("../util/_execute");

module.exports = class Product {
  constructor(id, title, imageUrl, description, price) {
    this.id = id;
    this.title = title;
    this.imageUrl = imageUrl;
    this.description = description;
    this.price = price;
  }

  save() {
    return executeQuery(
      "INSERT INTO products (title,price,imageUrl,description) VALUES (?,?,?,?)",
      [this.title, this.price, this.imageUrl, this.description],
    );
  }

  static deleteById(id) {}

  static fetchAll(cb) {
    return executeQuery("SELECT * FROM products");
  }

  static findById(id) {
    return executeQuery("SELECT * FROM products WHERE products.id = ?", [id]);
  }
};
