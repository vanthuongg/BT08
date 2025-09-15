// Lấy chi tiết sản phẩm theo id
const getProductDetail = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id).populate({ path: "category", select: "name" });
    if (!product) return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
    return res.status(200).json(product);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
const Product = require("../models/product");
// API: Đếm số khách mua và bình luận trên sản phẩm
const getProductStats = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);
    if (!product) return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
    const buyersCount = product.buyers ? product.buyers.length : 0;
    const commentsCount = product.comments ? product.comments.length : 0;
    return res.status(200).json({ buyersCount, commentsCount });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
const Category = require("../models/category");
const { getProductsService, createProductService, getSimilarProductsService } = require("../services/productService");
// Lấy sản phẩm tương tự (cùng category, loại trừ chính nó)
const getSimilarProducts = async (req, res) => {
  try {
    const { id } = req.params;
    const products = await getSimilarProductsService(id);
    return res.status(200).json(products);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// Lấy danh sách sản phẩm với phân trang
const getProducts = async (req, res) => {
  try {
    const { category, page = 1, limit = 6, search = "", minPrice, maxPrice } = req.query;
    const result = await getProductsService({ category, page, limit, search, minPrice, maxPrice });
    return res.status(200).json(result);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// Tạo sản phẩm mới
const createProduct = async (req, res) => {
  try {
    const { name, category, price, image } = req.body;
    const categoryDoc = await Category.findById(category);
    if (!categoryDoc) {
      return res.status(400).json({ message: "Category không tồn tại" });
    }
    const newProduct = await createProductService({ name, category, price, image });
    return res.status(201).json(newProduct);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

module.exports = { getProducts, createProduct, getSimilarProducts, getProductStats, getProductDetail };
