const Category = require("../models/category");

/**
 * Lấy danh sách danh mục, sắp xếp theo tên
 */
const getCategoriesService = async () => {
  const categories = await Category.find({}).sort({ name: 1 });
  return categories;
};

/**
 * Tạo danh mục mới
 */
const createCategoryService = async (name) => {
  if (!name || !name.trim()) {
    return { error: true, message: "Tên danh mục không hợp lệ" };
  }
  const existed = await Category.findOne({ name: name.trim() });
  if (existed) {
    return { error: true, message: "Danh mục đã tồn tại" };
  }
  const category = await Category.create({ name: name.trim() });
  return { error: false, category };
};

module.exports = {
  getCategoriesService,
  createCategoryService,
};
