import { useEffect, useState } from "react";
import { getProductsApi, getCategoriesApi, getFavoritesApi, addFavoriteApi, removeFavoriteApi } from "../util/api";
import { Spin, Pagination, Input, Button, message } from "antd";
import { Link } from "react-router-dom";
import { HeartFilled, HeartOutlined } from '@ant-design/icons';

const Products = ({ category }) => {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [search, setSearch] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [favorites, setFavorites] = useState([]); // Danh sách id sản phẩm yêu thích
  const limit = 6;
  // Lấy danh sách sản phẩm yêu thích
  const loadFavorites = async () => {
    try {
      const res = await getFavoritesApi();
      if (res && res.data) {
        setFavorites(res.data.map(p => p._id));
      }
    } catch (e) {
      // ignore
    }
  };

  useEffect(() => {
    loadFavorites();
  }, []);
  // Thêm/xóa sản phẩm yêu thích
  const handleToggleFavorite = async (productId) => {
    if (favorites.includes(productId)) {
      // Xóa khỏi yêu thích
      await removeFavoriteApi(productId);
      setFavorites(favorites.filter(id => id !== productId));
      message.success("Đã xóa khỏi yêu thích");
    } else {
      await addFavoriteApi(productId);
      setFavorites([...favorites, productId]);
      message.success("Đã thêm vào yêu thích");
    }
  };

  useEffect(() => {
    if (category) setSelectedCategory(category);
  }, [category]);

  useEffect(() => {
    loadProducts();
    // eslint-disable-next-line
  }, [page, selectedCategory, search, minPrice, maxPrice]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategoriesApi();
        if (Array.isArray(data)) setCategories(data);
      } catch (e) {
        // ignore
      }
    };
    fetchCategories();
  }, []);

  const loadProducts = async () => {
    if (loading) return;
    setLoading(true);

    const data = await getProductsApi(page, limit, selectedCategory, search, minPrice, maxPrice);

    setProducts(data.products || []);
    setTotalProducts(data.total || 0);

    setLoading(false);
  };

  return (
    <div style={{ padding: 20 }}>
      {/* Thanh tìm kiếm và lọc */}
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <Input.Search
          placeholder="Tìm kiếm sản phẩm"
          value={search}
          onChange={e => setSearch(e.target.value)}
          onSearch={() => { setPage(1); loadProducts(); }}
          style={{ width: 200 }}
        />
        <Input
          placeholder="Giá từ"
          type="number"
          value={minPrice}
          onChange={e => setMinPrice(e.target.value)}
          style={{ width: 100 }}
        />
        <Input
          placeholder="Đến"
          type="number"
          value={maxPrice}
          onChange={e => setMaxPrice(e.target.value)}
          style={{ width: 100 }}
        />
        <Button onClick={() => { setPage(1); loadProducts(); }}>Lọc</Button>
        <Button onClick={() => { setSearch(""); setMinPrice(""); setMaxPrice(""); setPage(1); }}>Xóa lọc</Button>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
        <h2 style={{ margin: 0 }}>
          Danh sách sản phẩm {selectedCategory && `(${categories.find(c=>c._id===selectedCategory)?.name || ""})`}
        </h2>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <select
            value={selectedCategory}
            onChange={(e) => { setSelectedCategory(e.target.value); setPage(1); }}
            style={{ padding: 8 }}
          >
            <option value="">Tất cả danh mục</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>{c.name}</option>
            ))}
          </select>
          <Link
            to="/products/create"
            style={{
              padding: "8px 16px",
              backgroundColor: "#1890ff",
              color: "white",
              textDecoration: "none",
              borderRadius: "4px",
            }}
          >
            + Thêm sản phẩm
          </Link>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, marginTop: 20 }}>
        {products.map((p) => (
          <div key={p._id} style={{ border: "1px solid #ddd", padding: 10, position: 'relative' }}>
            <Link to={`/products/${p._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              <img src={p.image} alt={p.name} width="100%" />
              <h4>{p.name}</h4>
              <p>{p.price} VND</p>
              <p style={{ color: "#888" }}>Danh mục: {p?.category?.name || "-"}</p>
            </Link>
            <span
              style={{ position: 'absolute', top: 10, right: 10, fontSize: 22, color: '#eb2f96', cursor: 'pointer' }}
              onClick={() => handleToggleFavorite(p._id)}
              title={favorites.includes(p._id) ? 'Bỏ yêu thích' : 'Yêu thích'}
            >
              {favorites.includes(p._id) ? <HeartFilled /> : <HeartOutlined />}
            </span>
          </div>
        ))}
      </div>

      {loading && <Spin style={{ marginTop: 20 }} />}

      <div style={{ display: "flex", justifyContent: "right", marginTop: 20 }}>
        <Pagination
          current={page}
          pageSize={limit}
          total={totalProducts}
          onChange={(p) => setPage(p)}
        />
      </div>
    </div>
  );
};

export default Products;
