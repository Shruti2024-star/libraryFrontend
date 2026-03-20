import BookList from "../components/BookList";

function BooksPage() {
  return (
    <div className="container mt-5">
      <h2 className="mb-4">All Books</h2>
      <BookList />
    </div>
  );
}

export default BooksPage;