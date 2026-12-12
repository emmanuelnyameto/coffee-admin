import { createContext, useContext } from "react";
import useFetch from "../hooks/useFetch";
import { COFFEE_URL } from "../api";

const ProductContext = createContext(null);
const JSON_HEADERS = { "Content-Type": "application/json" };

// Shares the product list and the create/update/delete actions with every page.
export function ProductProvider({ children }) {
  const { data: products, setData: setProducts, loading, error } = useFetch(COFFEE_URL);

  // POST: create a product, then add the server's copy (with its new id) to state.
  async function addProduct(product) {
    const res = await fetch(COFFEE_URL, {
      method: "POST",
      headers: JSON_HEADERS,
      body: JSON.stringify(product),
    });
    if (!res.ok) throw new Error("Could not add product");
    const created = await res.json();
    setProducts((prev) => [...prev, created]);
    return created;
  }

  // PATCH: send only the changed fields, then merge the server's reply into state.
  async function updateProduct(id, changes) {
    const res = await fetch(`${COFFEE_URL}/${id}`, {
      method: "PATCH",
      headers: JSON_HEADERS,
      body: JSON.stringify(changes),
    });
    if (!res.ok) throw new Error("Could not update product");
    const updated = await res.json();
    setProducts((prev) => prev.map((p) => (p.id === id ? updated : p)));
    return updated;
  }

  // DELETE: remove on the server, then filter it out of state.
  async function deleteProduct(id) {
    const res = await fetch(`${COFFEE_URL}/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Could not delete product");
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }

  const value = { products, loading, error, addProduct, updateProduct, deleteProduct };
  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>;
}

export function useProducts() {
  const ctx = useContext(ProductContext);
  if (!ctx) throw new Error("useProducts must be used inside <ProductProvider>");
  return ctx;
}