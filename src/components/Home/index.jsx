import "./index.css";
import { useNavigate } from "react-router-dom";
import books from "../../data/book";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">

      {/* Hero Section */}
      <div className="hero">
        <h1>📚 Welcome to BookStore</h1>
        <p>Discover the best books at affordable prices</p>
        <button onClick={() => navigate("/book")}>
          Browse Books
        </button>
      </div>

      {/* Featured Books */}
      <div className="featured">
        <h2>Featured Books</h2>

        <div className="grid">
          {books.slice(0, 3).map(book => (
           <div className="card" key={book.id}>
            
            <img 
                src={book.image} 
                alt={book.title} 
                className="book-img"
            />

            <h3>{book.title}</h3>
            <p>₹{book.price}</p>

            <button onClick={() => navigate(`/book/${book.id}`)}>
                View More
            </button>

            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export default Home;