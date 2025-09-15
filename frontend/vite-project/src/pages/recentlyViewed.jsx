import { useEffect, useState } from "react";
import { getRecentlyViewedApi } from "../util/api";
import { Link } from "react-router-dom";
import { Spin } from "antd";

const RecentlyViewed = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchViewed = async () => {
      setLoading(true);
      try {
        const res = await getRecentlyViewedApi();
        setProducts(res.data || []);
      } catch (e) {
        setProducts([]);
      }
      setLoading(false);
    };
    fetchViewed();
  }, []);

  if (loading) return <Spin style={{ margin: 20 }} />;
  if (!products.length) return <div>Chưa có sản phẩm đã xem</div>;

  return (
    <div style={{ margin: 20 }}>
      <h3>Sản phẩm đã xem gần đây</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
        {products.map((p) => (
          <Link key={p._id} to={`/products/${p._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
            <div style={{ border: "1px solid #ddd", padding: 10, borderRadius: 6 }}>
              <img src={p.image} alt={p.name} width="100%" style={{ borderRadius: 4 }} />
              <h4>{p.name}</h4>
              <p>{p.price} VND</p>
              <p style={{ color: "#888" }}>Danh mục: {p?.category?.name || "-"}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default RecentlyViewed;
