import { useNavigate, useParams } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-xl font-bold">Product ID: {id}</h2>

      <button
        onClick={() => navigate("/products")}
        className="bg-gray-800 text-white px-4 py-2 rounded w-24"
      >
        Back
      </button>
    </div>
  );
}

export default ProductDetails;
