import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const userInfo = JSON.parse(localStorage.getItem("userInfo") || "null");

  const logout = () => {
    localStorage.removeItem("userInfo");
    navigate("/login");
  };

  return (
    <nav style={{ padding: "1rem", display: "flex", gap: "1rem", borderBottom: "1px solid #eee" }}>
      <Link to="/">Home</Link>
      {!userInfo && (<>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </>)}
      {userInfo && (
        <>
          <span style={{ marginLeft: "auto" }}>Hi, {userInfo.name}</span>
          <button onClick={logout}>Logout</button>
        </>
      )}
    </nav>
  );
}
