import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <li className="card">
      <Link to={`/products/${product.id}`}>
        <h2>{product.name}</h2>
      </Link>
      <p className="muted">{product.origin}</p>
      <p>{product.description}</p>
      <p className="price">${Number(product.price).toFixed(2)}</p>
    </li>
  );
}