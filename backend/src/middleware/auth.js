require("dotenv").config();
const jwt = require("jsonwebtoken");

const whiteLists = ["/", "/register", "/login"];

const auth = (req, res, next) => {
  // Bỏ qua các API không cần check token
  if (whiteLists.some((item) => `/v1/api${item}` === req.originalUrl)) {
    return next();
  }

  // Lấy token từ header
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({
      message: "Bạn chưa truyền Access Token ở header",
    });
  }

  const token = authHeader.split(" ")[1]; // format: Bearer <token>
  if (!token) {
    return res.status(401).json({
      message: "Token không hợp lệ",
    });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = {
      email: decoded.email,
      name: decoded.name,
      createdBy: "hoidanit",
    };

    console.log("✅ check token:", decoded);
    return next();
  } catch (error) {
    console.error("❌ auth error:", error);
    return res.status(401).json({
      message: "Token bị hết hạn hoặc không hợp lệ",
    });
  }
};

module.exports = auth;
