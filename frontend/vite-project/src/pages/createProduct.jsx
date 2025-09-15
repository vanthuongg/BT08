import { useState, useEffect } from "react";
import { createProductApi, getCategoriesApi, createCategoryApi } from "../util/api";
import { message } from "antd";
import { useNavigate } from "react-router-dom";

const CreateProductPage = () => {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !category || !price || !image) {
      message.error("Vui lòng nhập đầy đủ thông tin sản phẩm!");
      return;
    }

    setLoading(true);
    try {
      const res = await createProductApi(name, category, price, image);
      if (res && res._id) {
        message.success("Tạo sản phẩm thành công!");
        setName("");
        setCategory("");
        setPrice("");
        setImage("");
        navigate("/products");

      } else {
        message.error(res?.message || "Tạo sản phẩm thất bại!");
      }
    } catch (err) {
      message.error("Có lỗi xảy ra khi gọi API!");
    }
    setLoading(false);
  };

  // Load categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await getCategoriesApi();
        if (Array.isArray(res)) setCategories(res);
      } catch (e) {
        // ignore
      }
    };
    fetchCategories();
  }, []);

  const handleCreateCategory = async () => {
    if (!newCategory.trim()) {
      message.error("Nhập tên danh mục");
      return;
    }
    try {
      const res = await createCategoryApi(newCategory.trim());
      if (res && res._id) {
        message.success("Đã thêm danh mục");
        setCategories((prev) => [...prev, res].sort((a,b)=>a.name.localeCompare(b.name)));
        setCategory(res._id);
        setNewCategory("");
      } else {
        message.error(res?.message || "Thêm danh mục thất bại");
      }
    } catch (e) {
      message.error("Có lỗi khi thêm danh mục");
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "30px auto" }}>
      <h2>Thêm sản phẩm mới</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 10 }}>
          <label>Tên sản phẩm:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ width: "100%", padding: 8 }}
          />
        </div>
        <div style={{ marginBottom: 10 }}>
          <label>Danh mục:</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{ width: "100%", padding: 8 }}
          >
            <option value="">-- Chọn danh mục --</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>{c.name}</option>
            ))}
          </select>
          <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
            <input
              type="text"
              placeholder="Thêm danh mục mới"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              style={{ flex: 1, padding: 8 }}
            />
            <button type="button" onClick={handleCreateCategory} style={{ padding: "8px 12px" }}>Thêm</button>
          </div>
        </div>
        <div style={{ marginBottom: 10 }}>
          <label>Giá:</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            style={{ width: "100%", padding: 8 }}
          />
        </div>
        <div style={{ marginBottom: 10 }}>
          <label>Link ảnh:</label>
          <input
            type="text"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            style={{ width: "100%", padding: 8 }}
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          style={{
            padding: "10px 20px",
            backgroundColor: "#1890ff",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          {loading ? "Đang lưu..." : "Tạo sản phẩm"}
        </button>
      </form>
    </div>
  );
};

export default CreateProductPage;
