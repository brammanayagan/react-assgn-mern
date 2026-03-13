import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <nav className="bg-black text-white px-6 py-3 flex justify-between items-center">
        <h1 className="text-xl font-bold">MyApp</h1>

        <div className="flex gap-6">
          <Link to="/home" className="hover:text-gray-300">
            Home
          </Link>
          <Link to="/" className="hover:text-gray-300">
            Logout
          </Link>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
