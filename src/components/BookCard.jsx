import { useNavigate } from "react-router-dom";
import "./BookCard.css";

function BookCard({ book }) {
  const navigate = useNavigate();

  return (
    <div
      className="card h-100 shadow-sm book-card"
      style={{ cursor: "pointer"}}
      onClick={() => navigate(`/books/${book.id}`)}
    >
      <img
        src={book.imageUrl}
        className="card-img-top book-card-img"
        alt={book.title}
        style={{ height: "350px", objectFit: "cover" }}
      />

      <div className="card-body">
        <h5 className="card-title">{book.title}</h5>
        <p className="card-text text-muted">{book.author}</p>
      </div>
    </div>
  );
}

export default BookCard;