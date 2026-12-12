import { NavLink } from "react-router-dom";

export default function NavBar() {
  return (
    <header className="nav">
      <span className="brand">Coffee Admin</span>
      <nav aria-label="Main">
        {/* `end` stops "Home" from staying highlighted on every page */}
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/products" end>Products</NavLink>
        <NavLink to="/products/new">Add Product</NavLink>
      </nav>
    </header>
  );
}