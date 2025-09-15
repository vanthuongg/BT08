
const express = require("express");
const routerAPI = express.Router();
const auth = require("../middleware/auth");
const delay = require("../middleware/delay");
const userController = require("../controllers/userController");
const productController = require("../controllers/productController");
const categoryController = require("../controllers/categoryController");

// Áp dụng auth middleware cho tất cả các route dưới
routerAPI.use(auth);


// Test route
routerAPI.get("/", userController.getHomepage);

// Auth routes
routerAPI.post("/register", userController.createUser);
routerAPI.post("/login", userController.handleLogin);

// User routes
routerAPI.get("/user", userController.getUser);
routerAPI.get("/account", delay, userController.getAccount);
// Favorite product routes
routerAPI.post("/favorites/add", userController.addFavorite);
routerAPI.post("/favorites/remove", userController.removeFavorite);
routerAPI.get("/favorites", userController.getFavorites);
// Recently viewed product routes
routerAPI.post("/recently-viewed/add", userController.addRecentlyViewed);
routerAPI.get("/recently-viewed", userController.getRecentlyViewed);

// Product routes 
routerAPI.get("/products", productController.getProducts);
routerAPI.post("/products/create", productController.createProduct);
routerAPI.get("/products/:id", productController.getProductDetail);
routerAPI.get("/products/:id/similar", productController.getSimilarProducts);
routerAPI.get("/products/:id/stats", productController.getProductStats);

// Category routes
routerAPI.get("/categories", categoryController.getCategories);
routerAPI.post("/categories/create", categoryController.createCategory);

module.exports = routerAPI;
