import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  getProductDetailApi,
  getFavoritesApi,
  addFavoriteApi,
  removeFavoriteApi,
  addRecentlyViewedApi,
  getProductStatsApi
} from "../util/api";
import { message, Spin } from "antd";
import { HeartFilled, HeartOutlined } from '@ant-design/icons';
import axios from "../util/axios.customize";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState([]);
  const [stats, setStats] = useState({ buyersCount: 0, commentsCount: 0 });

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        // Lấy chi tiết sản phẩm
        const res = await getProductDetailApi(id);
        if (res && res.data) {
          setProduct(res.data);
        }
        // Lấy sản phẩm tương tự
        const sim = await axios.get(`/v1/api/products/${id}/similar`);
        setSimilar(sim.data || []);
        // Lấy danh sách yêu thích
        const fav = await getFavoritesApi();
        setFavorites(fav.data.map(p => p._id));
        // Lưu sản phẩm đã xem
        await addRecentlyViewedApi(id);
        // Lấy số khách mua và bình luận
        const statsRes = await getProductStatsApi(id);
        setStats(statsRes.data || { buyersCount: 0, commentsCount: 0 });
      } catch (e) {
        message.error("Không lấy được dữ liệu sản phẩm");
      }
      setLoading(false);
    };
    fetchProduct();
    // eslint-disable-next-line
  }, [id]);

  const handleToggleFavorite = async (productId) => {
    if (favorites.includes(productId)) {
      await removeFavoriteApi(productId);
      setFavorites(favorites.filter(id => id !== productId));
      message.success("Đã xóa khỏi yêu thích");
    } else {
      await addFavoriteApi(productId);
      setFavorites([...favorites, productId]);
      message.success("Đã thêm vào yêu thích");
    }
  };

  if (loading) return <Spin style={{ margin: 40 }} />;
  if (!product) return <div>Không tìm thấy sản phẩm</div>;

  return (
    <div style={{ maxWidth: 900, margin: "30px auto" }}>
      <div style={{ display: "flex", gap: 40 }}>
        <img src={product.image} alt={product.name} style={{ width: 300, borderRadius: 8 }} />
        <div>
          <h2>{product.name}</h2>
          <p>Giá: <b>{product.price} VND</b></p>
          <p>Danh mục: {product?.category?.name || "-"}</p>
          <p>
            <span style={{ marginRight: 16 }}>
              👤 Đã mua: <b>{stats.buyersCount}</b>
            </span>
            <span>
              💬 Bình luận: <b>{stats.commentsCount}</b>
            </span>
          </p>
          <span
            style={{ fontSize: 28, color: '#eb2f96', cursor: 'pointer' }}
            onClick={() => handleToggleFavorite(product._id)}
            title={favorites.includes(product._id) ? 'Bỏ yêu thích' : 'Yêu thích'}
          >
            {favorites.includes(product._id) ? <HeartFilled /> : <HeartOutlined />}
          </span>
        </div>
      </div>
      <div style={{ marginTop: 40 }}>
        <h3>Sản phẩm tương tự</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
          {similar.map((p) => (
            <div key={p._id} style={{ border: "1px solid #ddd", padding: 10, borderRadius: 6 }}>
              <img src={p.image} alt={p.name} width="100%" style={{ borderRadius: 4 }} />
              <h4>{p.name}</h4>
              <p>{p.price} VND</p>
              <p style={{ color: "#888" }}>Danh mục: {p?.category?.name || "-"}</p>
              <span
                style={{ fontSize: 20, color: '#eb2f96', cursor: 'pointer' }}
                onClick={() => handleToggleFavorite(p._id)}
                title={favorites.includes(p._id) ? 'Bỏ yêu thích' : 'Yêu thích'}
              >
                {favorites.includes(p._id) ? <HeartFilled /> : <HeartOutlined />}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
