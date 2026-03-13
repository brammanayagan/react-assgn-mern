import { Link } from "react-router-dom";

const Register = () => {
  return (
    <>
      <div className="flex flex-col items-center mt-20 gap-3">
        <h2 className="text-xl font-bold">Register</h2>

        <input className="border p-2" placeholder="Name" />
        <input className="border p-2" placeholder="Email" />
        <input className="border p-2" placeholder="Password" />

        <Link to="/">
          <button className="bg-green-500 text-white px-4 py-1">
            Register
          </button>
        </Link>
      </div>
    </>
  );
};

export default Register;
