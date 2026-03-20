import { useEffect, useState } from "react";
import { getAllIssues } from "../services/IssueService";
import { toast } from "react-toastify";

function AllIssueRecordsPage() {

  const [records, setRecords] = useState([]);

  useEffect(() => {

    const loadRecords = async () => {

      try {

        const res = await getAllIssues();
        setRecords(res.data);

      } catch {
        toast.error("Failed to load issue records");
      }

    };

    loadRecords();

  }, []);

  return (

    <div className="container mt-4">

      <h2 className="text-center mb-4">All Issue Records</h2>

      <div className="card shadow">

        <div className="card-body">

          <table className="table table-bordered table-hover">

            <thead className="table-dark">

              <tr>
                <th>ID</th>
                <th>Book Title</th>
                <th>User Name</th>
                <th>Status</th>
              </tr>

            </thead>

            <tbody>

              {records.length === 0 ? (

                <tr>
                  <td colSpan="4" className="text-center">
                    No records found
                  </td>
                </tr>

              ) : (

                records.map((rec) => (

                  <tr key={rec.id}>

                    <td>{rec.id}</td>
                    <td>{rec.bookTitle}</td>
                    <td>{rec.userName}</td>

                    <td>
                      {rec.status === "ISSUED" ? (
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

    </div>

  );

}

export default AllIssueRecordsPage;