import { useEffect, useState} from "react";
import { useLocation } from "react-router-dom";
import { searchBooks, getAllBooks } from "../services/bookService";

import BookCard from "./BookCard";
import { toast } from "react-toastify";



function BookList() {

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const query = new URLSearchParams(location.search);
const keyword = query.get("search");



  useEffect(() => {
    const fetchBooks = async () => {
  try {
    let res;

    if (keyword) {
      res = await searchBooks(keyword);
    } else {
      res = await getAllBooks();
    }

    setBooks(res.data);
  } catch (error) {
    toast.error(error || "Failed to load books");
  } finally {
    setLoading(false);
  }
};
    fetchBooks();
  }, [keyword]);

  if (loading) {
    return <h5 className="text-center mt-4">Loading books...</h5>;
  }

  if (books.length === 0) {
    return <h5 className="text-center mt-4">No books available</h5>;
  }

  return (
    <div className="row">
      {books.map((book) => (
        <div className="col-md-3 mb-4" key={book.id}>
          <BookCard book={book} />
        </div>
      ))}
    </div>
  );
}

export default BookList;