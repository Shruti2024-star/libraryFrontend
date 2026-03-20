import { useEffect, useState } from "react";
import { getMyBooks, getBorrowHistory } from "../services/IssueService";
import { toast } from "react-toastify";

function MyBorrowedBooks() {

  const [history, setHistory] = useState([]);
  const [activeBooks, setActiveBooks] = useState([]);

  useEffect(() => {

    const loadData = async () => {

      try {

        // HISTORY
        const historyRes = await getBorrowHistory();
        setHistory(historyRes.data);

        // ACTIVE BOOKS (existing API)
        const activeRes = await getMyBooks();

        const issued = activeRes.data.filter(
          (b) => b.status === "ISSUED"
        );

        setActiveBooks(issued);

      } catch {
        toast.error("Failed to load data");
      }

    };

    loadData();

  }, []);

  return (

    <div className="container-fluid mt-4">

      <h2 className="text-center mb-4">My Library Records</h2>

      {/* ================= HISTORY SECTION ================= */}
      <div className="card shadow mb-5">

        <div className="card-header bg-dark text-white">
          📜 Borrow History
        </div>

        <div className="card-body">

          <table className="table table-bordered table-hover">

            <thead className="table-secondary">

              <tr>
                <th>Title</th>
                <th>Issue Date</th>
                <th>Due Date</th>
                <th>Return Date</th>
                <th>Fine</th>
                <th>Status</th>
              </tr>

            </thead>

            <tbody>

              {history.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center">
                    No history found
                  </td>
                </tr>
              ) : (

                history.map((book, index) => (

                  <tr key={index}>

                    <td>{book.title}</td>
                    <td>{book.issueDate}</td>
                    <td>{book.dueDate}</td>

                    <td>
                      {book.returnDate || (
                        <span className="text-muted">Not Returned</span>
                      )}
                    </td>

                    <td>
                      {book.fine > 0 ? (
                        <span className="text-danger">₹{book.fine}</span>
                      ) : (
                        <span className="text-success">No Fine</span>
                      )}
                    </td>

                    <td>
                      {book.status === "ISSUED" ? (
                        <span className="badge bg-warning text-dark">
                          Issued
                        </span>
                      ) : (
                        <span className="badge bg-success">
                          Returned
                        </span>
                      )}
                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>


      {/* ================= ACTIVE BOOKS ================= */}
      <div className="card shadow">

        <div className="card-header bg-primary text-white">
          📚 Active Borrowed Books
        </div>

        <div className="card-body">

          <table className="table table-bordered table-hover">

            <thead className="table-dark">

              <tr>
                <th>Title</th>
                <th>Issue Date</th>
                <th>Due Date</th>
                <th>Fine</th>
                <th>Status</th>
              </tr>

            </thead>

            <tbody>

              {activeBooks.length === 0 ? (

                <tr>
                  <td colSpan="5" className="text-center">
                    No active borrowed books
                  </td>
                </tr>

              ) : (

                activeBooks.map((book, index) => (

                  <tr key={index}>

                    <td>{book.title}</td>
                    <td>{book.issueDate}</td>
                    <td>{book.dueDate}</td>

                    <td>
                      {book.fine > 0 ? (
                        <span className="text-danger">₹{book.fine}</span>
                      ) : (
                        <span className="text-success">No Fine</span>
                      )}
                    </td>

                    <td>
                      <span className="badge bg-warning text-dark">
                        Issued
                      </span>
                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );

}

export default MyBorrowedBooks;