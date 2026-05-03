import { Outlet, Link } from "react-router-dom";

function Layout() {
  return (
    <div>
      {/* Top Nav */}
      <nav style={{
        display: "flex",
        gap: "15px",
        padding: "10px",
        backgroundColor: "#1b45a3",
        color: "white"
      }}>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/add-pet">Add Pet</Link>
        <Link to="/pets">Pets</Link>
      </nav>

      {/* Page content */}
      <div style={{ padding: "20px" }}>
        <Outlet />
      </div>
    </div>
  );
}

export default Layout;
