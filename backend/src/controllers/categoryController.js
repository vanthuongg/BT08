const { getCategoriesService, createCategoryService } = require("../services/categoryService");

const getCategories = async (req, res) => {
  try {
    const categories = await getCategoriesService();
    return res.status(200).json(categories);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

const createCategory = async (req, res) => {
  try {
    const { name } = req.body;
    const result = await createCategoryService(name);
    if (result.error) {
      return res.status(result.message === "Danh mục đã tồn tại" ? 409 : 400).json({ message: result.message });
    }
    return res.status(201).json(result.category);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getCategories,
  createCategory,
};



