import { Link } from "react-router-dom";

function Products() {
  const products = [
    { id: 1, name: "Laptop" },
    { id: 2, name: "Mobile" },
    { id: 3, name: "Tablet" },
  ];

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Products</h2>

      <div className="flex flex-col gap-2">
        {products.map((p) => (
          <Link
            key={p.id}
            to={`/products/${p.id}`}
            className="border p-2 rounded hover:bg-gray-100"
          >
            {p.name}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Products;
