import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/auth.context";

function Header() {
  const { isAuthenticated, setIsAuthenticated, user, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear user state
    setIsAuthenticated(false);
    setUser({ email: "", name: "" });
    navigate("/login");
  };

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
        backgroundColor: "#f5f5f5",
        borderBottom: "1px solid #ddd",
      }}
    >
      {/* Logo */}
      <div>
        <Link to="/" style={{ textDecoration: "none", fontWeight: "bold", fontSize: "20px" }}>
          MyApp
        </Link>
      </div>

      {/* Navigation */}
      <nav>
        <Link to="/" style={{ marginRight: "15px" }}>Home</Link>
        <Link to="/user" style={{ marginRight: "15px" }}>User</Link>
        <Link to="/products">Product</Link>
      </nav>

      {/* Auth Section */}
      <div>
        {isAuthenticated ? (
          <>
            <span style={{ marginRight: "15px" }}>Hello, {user?.name || "User"} 👋</span>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ marginRight: "10px" }}>Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </header>
  );
}

export default Header;
