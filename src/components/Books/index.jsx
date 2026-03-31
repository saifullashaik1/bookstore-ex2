import "./index.css";
import books from "../../data/book";
import { useContext } from "react";
import { CartContext } from "../../context/Context";
import { useNavigate } from "react-router-dom";

function Books() {
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  return (
    <div className="books-container">
      <h2>All Books</h2>

      <div className="books-grid">
        {books.map(book => (
          <div className="book-card" key={book.id}>
            
            <img
              src={book.image}
              alt={book.title}
              onClick={() => navigate(`/book/${book.id}`)}
            />

            <h3 onClick={() => navigate(`/book/${book.id}`)}>
              {book.title}
            </h3>

            <p>₹{book.price}</p>

            <button onClick={() => addToCart(book)}>
              Add to Cart
            </button>

          </div>
        ))}
      </div>
    </div>
  );
}

export default Books;