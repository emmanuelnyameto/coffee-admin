import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { STORE_URL } from "../api";

export default function Home() {
  const { data, loading, error } = useFetch(STORE_URL);
  const store = data[0];

  if (loading) return <p>Loading…</p>;
  if (error || !store) return <p role="alert">Could not load store info. Is the server running?</p>;

  return (
    <section className="hero">
      <h1>{store.name}</h1>
      <p className="lead">{store.description}</p>
      <p className="muted">Call us: {store.phone_number}</p>
      <div className="actions">
        <Link className="btn" to="/products">Browse products</Link>
        <Link className="btn btn-ghost" to="/products/new">Add a product</Link>
      </div>
    </section>
  );
}