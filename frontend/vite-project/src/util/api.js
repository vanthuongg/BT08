// API lấy chi tiết sản phẩm theo id
const getProductDetailApi = (id) => {
  return axios.get(`/v1/api/products/${id}`);
};
// API lấy số khách mua và bình luận
const getProductStatsApi = (productId) => {
  return axios.get(`/v1/api/products/${productId}/stats`);
};
// API sản phẩm đã xem
const addRecentlyViewedApi = (productId) => {
  return axios.post("/v1/api/recently-viewed/add", { productId });
};
const getRecentlyViewedApi = () => {
  return axios.get("/v1/api/recently-viewed");
};
import axios from './axios.customize';

// API tạo user mới (Register)
const createUserApi = (name, email, password) => {
  const URL_API = "/v1/api/register";
  const data = { name, email, password };
  return axios.post(URL_API, data);
};

// API login
const loginApi = (email, password) => {
  const URL_API = "/v1/api/login";
  const data = { email, password };
  return axios.post(URL_API, data);
};

// API lấy thông tin user
const getUserApi = () => {
  const URL_API = "/v1/api/user";
  return axios.get(URL_API);
};

const getProductsApi = (page = 1, limit = 6, category = "", search = "", minPrice = "", maxPrice = "") => {
  let URL_API = `/v1/api/products?page=${page}&limit=${limit}`;
  if (category) URL_API += `&category=${category}`;
  if (search) URL_API += `&search=${encodeURIComponent(search)}`;
  if (minPrice) URL_API += `&minPrice=${minPrice}`;
  if (maxPrice) URL_API += `&maxPrice=${maxPrice}`;
  return axios.get(URL_API);
};

const createProductApi = (name, category, price, image) => {
  const URL_API = "/v1/api/products/create";
  const data = { name, category, price, image };
  return axios.post(URL_API, data);
};

const getCategoriesApi = () => {
  const URL_API = "/v1/api/categories";
  return axios.get(URL_API);
};

const createCategoryApi = (name) => {
  const URL_API = "/v1/api/categories/create";
  const data = { name };
  return axios.post(URL_API, data);
};


// API sản phẩm yêu thích
const addFavoriteApi = (productId) => {
  return axios.post("/v1/api/favorites/add", { productId });
};
const removeFavoriteApi = (productId) => {
  return axios.post("/v1/api/favorites/remove", { productId });
};
const getFavoritesApi = () => {
  return axios.get("/v1/api/favorites");
};

export {
  createUserApi,
  loginApi,
  getUserApi,
  getProductsApi,
  createProductApi,
  getCategoriesApi,
  createCategoryApi,
  addFavoriteApi,
  removeFavoriteApi,
  getFavoritesApi,
  addRecentlyViewedApi,
  getRecentlyViewedApi,
  getProductStatsApi,
  getProductDetailApi
};
