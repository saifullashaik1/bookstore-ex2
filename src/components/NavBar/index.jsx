import "./index.css";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../../context/Context";

function Navbar() {
  const { cart } = useContext(CartContext);

  return (
    <nav className="navbar">
      <h2>📚 BookStore</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/book">Books</Link>
        <Link to="/cart">Cart ({cart.length})</Link>
      </div>
    </nav>
  );
}

export default Navbar;