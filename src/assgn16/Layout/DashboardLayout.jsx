import { Link, Outlet } from "react-router-dom";

function DashboardLayout() {
  return (
    <>
      <nav className="bg-black text-white px-6 py-3 flex gap-6">
        <Link to="/dashboard">Home</Link>
        <Link to="/dashboard/profile">Profile</Link>
        <Link to="/products">Products</Link>
      </nav>

      <div className="p-6">
        <Outlet />
      </div>
    </>
  );
}

export default DashboardLayout;
