// src/pages/user.jsx
import { notification, Table } from "antd";
import { useEffect, useState } from "react";
import { getUserApi } from "../util/api";

const UserPage = () => {
  const [dataSource, setDataSource] = useState([]);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await getUserApi();

        // Nếu res có field data thì lấy ra, còn không thì fallback về []
        const users = Array.isArray(res)
          ? res
          : Array.isArray(res?.data)
          ? res.data
          : [];

        if (users.length > 0) {
          setDataSource(users);
        } else {
          notification.warning({
            message: "No Users Found",
            description: "Không có dữ liệu người dùng nào.",
          });
        }
      } catch (error) {
        notification.error({
          message: "Fetch Users Failed",
          description: error.message || "Có lỗi khi tải danh sách người dùng",
        });
      }
    };

    fetchUser();
  }, []);

  const columns = [
    {
      title: "Id",
      dataIndex: "_id",
      key: "_id",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Role",
      dataIndex: "role",
      key: "role",
    },
  ];

  return (
    <div style={{ padding: 30 }}>
      <Table
        bordered
        dataSource={dataSource}
        columns={columns}
        rowKey="_id"
      />
    </div>
  );
};

export default UserPage;
