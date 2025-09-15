/**
 * Thêm sản phẩm vào danh sách đã xem
 */
const addRecentlyViewedService = async (email, productId) => {
  try {
    const user = await User.findOne({ email });
    if (!user) return { EC: 1, EM: "User không tồn tại" };
    user.recentlyViewed = user.recentlyViewed || [];
    // Xóa nếu đã có để đưa lên đầu
    user.recentlyViewed = user.recentlyViewed.filter(id => id.toString() !== productId);
    user.recentlyViewed.unshift(productId);
    // Giới hạn 20 sản phẩm gần nhất
    if (user.recentlyViewed.length > 20) user.recentlyViewed = user.recentlyViewed.slice(0, 20);
    await user.save();
    return { EC: 0, EM: "Đã lưu sản phẩm đã xem" };
  } catch (error) {
    return { EC: -1, EM: "Lỗi khi lưu sản phẩm đã xem" };
  }
};

/**
 * Lấy danh sách sản phẩm đã xem của user
 */
const getRecentlyViewedService = async (email) => {
  try {
    const user = await User.findOne({ email }).populate({ path: 'recentlyViewed', populate: { path: 'category', select: 'name' } });
    if (!user) return { EC: 1, EM: "User không tồn tại" };
    return { EC: 0, EM: "Lấy danh sách đã xem thành công", data: user.recentlyViewed || [] };
  } catch (error) {
    return { EC: -1, EM: "Lỗi khi lấy danh sách đã xem" };
  }
};
require("dotenv").config();
const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const saltRounds = 10;

/**
 * Tạo user mới
 */
const createUserService = async (name, email, password) => {
  try {

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return {
        EC: 1,
        EM: "Email đã tồn tại, vui lòng chọn email khác!",
      };
    } 

    const hashPassword = await bcrypt.hash(password, saltRounds);


    const newUser = await User.create({
      name,
      email,
      password: hashPassword,
      role: "User",
    });

    return {
      EC: 0,
      EM: "Tạo user thành công",
      data: {
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      },
    };
  } catch (error) {
    console.error("createUserService error:", error);
    return {
      EC: -1,
      EM: "Có lỗi xảy ra khi tạo user",
    };
  }
};

/**
 * Đăng nhập user
 */

const loginService = async (email, password) => {
  try {
    // 1. Tìm user theo email
    const user = await User.findOne({ email });
    if (!user) {
      return {
        EC: 1,
        EM: "Email/Password không hợp lệ",
      };
    }

    // 2. So sánh mật khẩu
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return {
        EC: 2,
        EM: "Email/Password không hợp lệ",
      };
    }

    // 3. Tạo payload JWT
    const payload = {
      email: user.email,
      name: user.name,
      role: user.role,
    };

    // 4. Kiểm tra JWT_SECRET
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not defined in .env file");
    }

    // 5. Ký token
    const access_token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRE || "7d",
    });

    // 6. Trả về kết quả
    return {
      EC: 0,
      EM: "Đăng nhập thành công",
      access_token,
      user: {
        email: user.email,
        name: user.name,
        role: user.role,
      },
    };
  } catch (error) {
    console.error("loginService error:", error.message);
    return {
      EC: -1,
      EM: "Có lỗi xảy ra khi đăng nhập",
    };
  }
};


/**
 * Lấy danh sách user (ẩn mật khẩu)
 */
const getUserService = async () => {
  try {
    const users = await User.find({}).select("-password");
    return {
      EC: 0,
      EM: "Lấy danh sách user thành công",
      data: users,
    };
  } catch (error) {
    console.error("getUserService error:", error);
    return {
      EC: -1,
      EM: "Có lỗi xảy ra khi lấy danh sách user",
    };
  }
};


/**
 * Thêm sản phẩm vào danh sách yêu thích
 */
const addFavoriteService = async (email, productId) => {
  try {
    const user = await User.findOne({ email });
    if (!user) return { EC: 1, EM: "User không tồn tại" };
    if (user.favorites && user.favorites.includes(productId)) {
      return { EC: 2, EM: "Sản phẩm đã có trong danh sách yêu thích" };
    }
    user.favorites = user.favorites || [];
    user.favorites.push(productId);
    await user.save();
    return { EC: 0, EM: "Đã thêm sản phẩm vào yêu thích" };
  } catch (error) {
    return { EC: -1, EM: "Lỗi khi thêm sản phẩm yêu thích" };
  }
};

/**
 * Xóa sản phẩm khỏi danh sách yêu thích
 */
const removeFavoriteService = async (email, productId) => {
  try {
    const user = await User.findOne({ email });
    if (!user) return { EC: 1, EM: "User không tồn tại" };
    user.favorites = (user.favorites || []).filter(id => id.toString() !== productId);
    await user.save();
    return { EC: 0, EM: "Đã xóa sản phẩm khỏi yêu thích" };
  } catch (error) {
    return { EC: -1, EM: "Lỗi khi xóa sản phẩm yêu thích" };
  }
};

/**
 * Lấy danh sách sản phẩm yêu thích của user
 */
const getFavoritesService = async (email) => {
  try {
    const user = await User.findOne({ email }).populate({ path: 'favorites', populate: { path: 'category', select: 'name' } });
    if (!user) return { EC: 1, EM: "User không tồn tại" };
    return { EC: 0, EM: "Lấy danh sách yêu thích thành công", data: user.favorites || [] };
  } catch (error) {
    return { EC: -1, EM: "Lỗi khi lấy danh sách yêu thích" };
  }
};

module.exports = {
  createUserService,
  loginService,
  getUserService,
  addFavoriteService,
  removeFavoriteService,
  getFavoritesService,
  addRecentlyViewedService,
  getRecentlyViewedService,
};
