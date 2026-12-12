import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useProducts } from "../context/ProductContext";

const EMPTY = { name: "", description: "", origin: "", price: "" };

export default function AddProduct() {
  const { addProduct } = useProducts();
  const navigate = useNavigate();
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState("");
  const nameRef = useRef(null);

  // Put the cursor in the first field when the page opens.
  useEffect(() => {
    nameRef.current?.focus();
  }, []);

  // One handler for every field: the input's `name` attribute picks the key.
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const price = Number(form.price);

    if (!form.name.trim() || !form.origin.trim()) {
      setError("Name and origin are required.");
      return;
    }
    if (!(price > 0)) {
      setError("Price must be greater than 0.");
      return;
    }

    try {
      await addProduct({
        name: form.name.trim(),
        description: form.description.trim(),
        origin: form.origin.trim(),
        price, // store a number, not a string
      });
      navigate("/products");
    } catch {
      setError("Something went wrong saving the product. Try again.");
    }
  }

  return (
    <section>
      <h1>Add a product</h1>
      <form onSubmit={handleSubmit} className="form">
        <label>
          Name
          <input ref={nameRef} name="name" value={form.name} onChange={handleChange} />
        </label>
        <label>
          Origin
          <input name="origin" value={form.origin} onChange={handleChange} />
        </label>
        <label>
          Description
          <textarea name="description" rows="3" value={form.description} onChange={handleChange} />
        </label>
        <label>
          Price
          <input name="price" type="number" step="0.01" min="0" value={form.price} onChange={handleChange} />
        </label>

        {error && <p role="alert" className="error">{error}</p>}
        <button type="submit" className="btn">Add product</button>
      </form>
    </section>
  );
}