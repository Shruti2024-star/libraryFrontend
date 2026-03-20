import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getBookById, deleteBook } from "../services/bookService";
import { borrowBook, returnBook, getMyBooks } from "../services/IssueService";
import { toast } from "react-toastify";
import { AuthContext } from "../context/AuthContext";
import { reserveBook } from "../services/reservationService";

function BookDetailsPage() {

  const { id } = useParams();
  const navigate = useNavigate();
  const { role, user } = useContext(AuthContext);

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  const [totalBorrowed, setTotalBorrowed] = useState(0);
  const [bookIssues, setBookIssues] = useState([]); // issues for THIS book

  useEffect(() => {

    const loadData = async () => {

      try {

        // get book
        const bookRes = await getBookById(id);
        setBook(bookRes.data);

        // get user borrowed books
        const myBooksRes = await getMyBooks();

        // all issued books
        const issuedBooks = myBooksRes.data.filter(
          (b) => b.status === "ISSUED"
        );

        // total borrowed count
        setTotalBorrowed(issuedBooks.length);

        // issues for THIS book
        const issuesForThisBook = issuedBooks.filter(
          (b) => Number(b.bookId) === Number(id)
        );

        setBookIssues(issuesForThisBook);

      } catch (error) {

        toast.error(error|| "Failed to load book details");

      } finally {

        setLoading(false);

      }

    };

    loadData();

  }, [id]);


  // BORROW
  const handleBorrow = async () => {
    console.log("USER:", user);
    console.log("ROLE:", role);

    try {

      const requestBody = {
        userId: Number(user.id),
        bookId: Number(id)
      };

      await borrowBook(requestBody);

      toast.success("Book borrowed successfully");

      navigate("/my-books");

    } catch (error) {

      toast.error(
        error.response?.data?.message || "Borrow failed"
      );

    }

  };


  // RETURN
  const handleReturn = async () => {

    if (bookIssues.length === 0) {
      toast.error("No borrowed record found");
      return;
    }

    const issueId = bookIssues[0].id;
    console.log(issueId);
    console.log(bookIssues);

    try {

      await returnBook(issueId);

      toast.success("Book returned successfully");

      navigate("/my-books");

    } catch (error) {

      toast.error(
        error.response?.data?.message || "Return failed"
      );

    }

  };

  //reserve
  const handleReserve = async () => {

  try {

    const requestBody = {
      userId: Number(user.id),
      bookId: Number(id)
    };

    await reserveBook(requestBody);

    toast.success("Book reserved successfully");

  } catch (error) {

    toast.error(
      error.response?.data?.message || "Reservation failed"
    );

  }

};


  // DELETE
  const handleDelete = async () => {

    if (!window.confirm("Are you sure you want to delete this book?")) return;

    try {

      await deleteBook(id);

      toast.success("Book deleted successfully");

      navigate("/books");

    } catch {

      toast.error("Failed to delete book");

    }

  };


  if (loading) return <h5 className="text-center mt-5">Loading...</h5>;
  if (!book) return <h5 className="text-center mt-5">Book not found</h5>;


  return (

    <div className="container mt-5">

      <div className="row">

        {/* BOOK IMAGE */}
        <div className="col-md-4">

          <img
            src={book.imageUrl}
            alt={book.title}
            className="img-fluid rounded shadow"
            style={{ height: "500px", objectFit: "cover" }}
          />

        </div>

        {/* BOOK DETAILS */}
        <div className="col-md-8">

          <h2>{book.title}</h2>

          <h5 className="text-muted mb-3">
            by {book.author}
          </h5>

          <p>{book.description || "No description available"}</p>

          <h6 className="mt-4">
            Available Copies :
            <span className="text-success ms-2">
              {book.availableCopies}
            </span>
          </h6>

          <h6>Total Copies : {book.totalCopies}</h6>


          {/* BORROW BUTTON */}
          {totalBorrowed < 3 && book.availableCopies > 0 && (

            <button
              className="btn btn-primary mt-3 me-2"
              onClick={handleBorrow}
            >
              Borrow Book
            </button>

          )}


          {/* RETURN BUTTON */}
          {bookIssues.length > 0 && (

            <button
              className="btn btn-danger mt-3"
              onClick={handleReturn}
            >
              Return Book
            </button>

          )}

          {/* RESERVE BUTTON (ONLY WHEN NO COPIES AVAILABLE) */}
{book.availableCopies === 0 && (

  <button
    className="btn btn-secondary mt-3 ms-3"
    onClick={handleReserve}
  >
    Reserve Book
  </button>

)}


          {(role === "ADMIN" || role === "LIBRARIAN") && (

            <div className="mt-4">

              <button
                className="btn btn-primary"
                onClick={() => navigate("/books/add")}
              >
                Add Book
              </button>

              <button
                className="btn btn-warning ms-2"
                onClick={() => navigate(`/books/edit/${book.id}`)}
              >
                Update Book
              </button>

            </div>

          )}

          {role === "ADMIN" && (

            <button
              className="btn btn-danger mt-3"
              onClick={handleDelete}
            >
              Delete Book
            </button>

          )}

        </div>

      </div>

    </div>

  );

}

export default BookDetailsPage;