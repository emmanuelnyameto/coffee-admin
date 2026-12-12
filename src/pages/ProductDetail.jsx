import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useProducts } from "../context/ProductContext";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, loading, error, updateProduct, deleteProduct } = useProducts();

  const [editing, setEditing] = useState(false);
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  // URL params are strings, json-server ids may be numbers, so compare as strings.
  const product = products.find((p) => String(p.id) === id);

  if (loading) return <p>Loading…</p>;
  if (error) return <p role="alert">Could not load products. Is the server running?</p>;
  if (!product) {
    return (
      <p>
        Product not found. <Link to="/products">Back to products</Link>
      </p>
    );
  }

  function startEditing() {
    setPrice(String(product.price));
    setDescription(product.description);
    setMessage("");
    setEditing(true);
  }

  async function handleSave(e) {
    e.preventDefault();
    const newPrice = Number(price);
    if (!(newPrice > 0)) {
      setMessage("Price must be greater than 0.");
      return;
    }
    try {
      await updateProduct(product.id, { price: newPrice, description });
      setEditing(false);
    } catch {
      setMessage("Could not save changes. Try again.");
    }
  }

  async function handleDelete() {
    try {
      await deleteProduct(product.id);
      navigate("/products");
    } catch {
      setMessage("Could not delete this product. Try again.");
    }
  }

  return (
    <section>
      <Link to="/products">← All products</Link>
      <h1>{product.name}</h1>
      <p className="muted">{product.origin}</p>

      {editing ? (
        <form onSubmit={handleSave} className="form">
          <label>
            Price
            <input type="number" step="0.01" min="0" value={price} onChange={(e) => setPrice(e.target.value)} />
          </label>
          <label>
            Description
            <textarea rows="3" value={description} onChange={(e) => setDescription(e.target.value)} />
          </label>
          <div className="actions">
            <button type="submit" className="btn">Save changes</button>
            <button type="button" className="btn btn-ghost" onClick={() => setEditing(false)}>Cancel</button>
          </div>
        </form>
      ) : (
        <>
          <p>{product.description}</p>
          <p className="price">${Number(product.price).toFixed(2)}</p>
          <div className="actions">
            <button className="btn" onClick={startEditing}>Edit</button>
            <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
          </div>
        </>
      )}

      {message && <p role="alert" className="error">{message}</p>}
    </section>
  );
}