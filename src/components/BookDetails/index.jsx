import "./index.css";
import { useParams, useNavigate } from "react-router-dom";
import books from "../../data/book";
import { useContext } from "react";
import { CartContext } from "../../context/Context";

function BookDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  // find book
  const book = books.find(b => b.id === parseInt(id));

  if (!book) {
    return <h2>Book not found 😢</h2>;
  }

  return (
    <div className="details-container">
      <img src={book.image} alt={book.title} />

      <div className="details">
        <h2>{book.title}</h2>
        <h4>by {book.author}</h4>
        <p>{book.description}</p>
        <h3>₹{book.price}</h3>

        <button onClick={() => addToCart(book)}>
          Add to Cart
        </button>

        <button onClick={() => navigate("/cart")}>
          Go to Cart
        </button>
      </div>
    </div>
  );
}

export default BookDetails;