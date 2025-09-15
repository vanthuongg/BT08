const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  price: { type: Number, required: true },
  image: { type: String, required: true },
  category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
  buyers: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }], // Danh sách user đã mua
  comments: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    content: String,
    createdAt: { type: Date, default: Date.now }
  }], // Danh sách bình luận
});

const Product = mongoose.model("Product", productSchema);

module.exports = Product;