import React, { useContext } from "react";
import { Button, Col, Divider, Form, Input, notification, Row } from "antd";
import { loginApi } from "../util/api";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { AuthContext } from "../components/context/auth.context";

const LoginPage = () => {
  const navigate = useNavigate();
  const { setUser } = useContext(AuthContext);

  const onFinish = async (values) => {
    const { email, password } = values;
    const res = await loginApi(email, password);

    if (res && res.access_token) {
      // Lưu token vào localStorage
      localStorage.setItem("access_token", res.access_token);

      // Cập nhật thông tin user trong Context
      setUser({
        email: res.user?.email,
        name: res.user?.name,
      });

      notification.success({
        message: "LOGIN USER",
        description: "Success",
      });

      navigate("/");
    } else {
      notification.error({
        message: "LOGIN USER",
        description: res?.message ?? "Error",
      });
    }
  };

  return (
    <Row justify="center" style={{ marginTop: "30px" }}>
      <Col xs={24} sm={18} md={12} lg={8}>
        <div
          style={{
            border: "1px solid #ccc",
            padding: "20px",
            borderRadius: "5px",
          }}
        >
          <legend>Đăng nhập</legend>
          <Form name="login" onFinish={onFinish} autoComplete="off" layout="vertical">
            <Form.Item
              label="Email"
              name="email"
              rules={[{ required: true, message: "Please input your email!" }]}
            >
              <Input />
            </Form.Item>

            <Form.Item
              label="Password"
              name="password"
              rules={[{ required: true, message: "Please input your password!" }]}
            >
              <Input.Password />
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit">
                Login
              </Button>
            </Form.Item>
          </Form>

          <Divider />
          <Link to="/">
            <ArrowLeftOutlined /> Quay lại trang chủ
          </Link>
          <div style={{ textAlign: "center", marginTop: "10px" }}>
            Chưa có tài khoản? <Link to="/register">Đăng ký tại đây</Link>
          </div>
        </div>
      </Col>
    </Row>
  );
};

export default LoginPage;
