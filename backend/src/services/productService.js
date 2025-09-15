// Lấy sản phẩm tương tự (cùng category, loại trừ chính nó)
const getSimilarProductsService = async (productId) => {
  const product = await Product.findById(productId);
  if (!product) return [];
  const products = await Product.find({
    category: product.category,
    _id: { $ne: productId }
  }).limit(8).populate({ path: "category", select: "name" });
  return products;
};
const Product = require("../models/product");

/**
 * Lấy danh sách sản phẩm với các điều kiện lọc, tìm kiếm, phân trang
 */
const getProductsService = async ({ category, page = 1, limit = 6, search = "", minPrice, maxPrice }) => {
  const query = {};

  // Fuzzy search theo tên sản phẩm
  if (search) {
    query.name = { $regex: search, $options: "i" };
  }

  // Lọc theo danh mục
  if (category) {
    query.category = category;
  }

  // Lọc theo giá
  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = Number(minPrice);
    if (maxPrice) query.price.$lte = Number(maxPrice);
  }

  const products = await Product.find(query)
    .populate({ path: "category", select: "name" })
    .skip((page - 1) * limit)
    .limit(Number(limit));

  const total = await Product.countDocuments(query);

  return {
    products,
    page: Number(page),
    totalPages: Math.ceil(total / limit),
    total
  };
};

/**
 * Tạo sản phẩm mới
 */
const createProductService = async ({ name, category, price, image }) => {
  const newProduct = await Product.create({ name, category, price, image });
  return newProduct;
};

module.exports = {
  getProductsService,
  createProductService,
  getSimilarProductsService,
};
