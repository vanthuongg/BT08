const {
  addRecentlyViewedService,
  getRecentlyViewedService,
} = require("../services/userService");
/**
 * Thêm sản phẩm vào danh sách đã xem
 */
const addRecentlyViewed = async (req, res) => {
  try {
    const { productId } = req.body;
    const email = req.user.email;
    const data = await addRecentlyViewedService(email, productId);
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ EC: -1, EM: "Có lỗi khi lưu sản phẩm đã xem" });
  }
};

/**
 * Lấy danh sách sản phẩm đã xem của user
 */
const getRecentlyViewed = async (req, res) => {
  try {
    const email = req.user.email;
    const data = await getRecentlyViewedService(email);
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ EC: -1, EM: "Có lỗi khi lấy danh sách đã xem" });
  }
};

const {
  createUserService,
  loginService,
  getUserService,
  addFavoriteService,
  removeFavoriteService,
  getFavoritesService,
} = require("../services/userService");
/**
 * Thêm sản phẩm vào danh sách yêu thích
 */
const addFavorite = async (req, res) => {
  try {
    const { productId } = req.body;
    const email = req.user.email;
    const data = await addFavoriteService(email, productId);
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ EC: -1, EM: "Có lỗi khi thêm sản phẩm yêu thích" });
  }
};

/**
 * Xóa sản phẩm khỏi danh sách yêu thích
 */
const removeFavorite = async (req, res) => {
  try {
    const { productId } = req.body;
    const email = req.user.email;
    const data = await removeFavoriteService(email, productId);
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ EC: -1, EM: "Có lỗi khi xóa sản phẩm yêu thích" });
  }
};

/**
 * Lấy danh sách sản phẩm yêu thích của user
 */
const getFavorites = async (req, res) => {
  try {
    const email = req.user.email;
    const data = await getFavoritesService(email);
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ EC: -1, EM: "Có lỗi khi lấy danh sách yêu thích" });
  }
};


const getHomepage = async (req, res) => {
    return res.render('index.ejs');
}

/**
 * Đăng ký user
 */
const createUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const data = await createUserService(name, email, password);
    return res.status(200).json(data);
  } catch (error) {
    console.error("createUser error:", error);
    return res.status(500).json({
      EC: -1,
      EM: "Có lỗi xảy ra khi đăng ký",
    });
  }
};

/**
 * Đăng nhập user
 */
const handleLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const data = await loginService(email, password);
    return res.status(200).json(data);
  } catch (error) {
    console.error("handleLogin error:", error);
    return res.status(500).json({
      EC: -1,
      EM: "Có lỗi xảy ra khi đăng nhập",
    });
  }
};

/**
 * Lấy danh sách user
 */
const getUser = async (req, res) => {
  try {
    const data = await getUserService();
    return res.status(200).json(data);
  } catch (error) {
    console.error("getUser error:", error);
    return res.status(500).json({
      EC: -1,
      EM: "Có lỗi xảy ra khi lấy danh sách user",
    });
  }
};

/**
 * Lấy thông tin account hiện tại
 * (middleware auth sẽ gán user vào req.user)
 */
const getAccount = async (req, res) => {
  try {
    return res.status(200).json({
      EC: 0,
      EM: "Lấy thông tin account thành công",
      data: req.user,
    });
  } catch (error) {
    console.error("getAccount error:", error);
    return res.status(500).json({
      EC: -1,
      EM: "Có lỗi xảy ra khi lấy account",
    });
  }
};

module.exports = {
  getHomepage,
  createUser,
  handleLogin,
  getUser,
  getAccount,
  addFavorite,
  removeFavorite,
  getFavorites,
  addRecentlyViewed,
  getRecentlyViewed,
};
