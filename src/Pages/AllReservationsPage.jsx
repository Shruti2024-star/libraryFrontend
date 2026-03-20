import { useEffect, useState } from "react";
import { getAllReservations } from "../services/reservationService";
import { toast } from "react-toastify";

function AllReservationsPage() {

  const [reservations, setReservations] = useState([]);

  useEffect(() => {

    const loadReservations = async () => {

      try {

        const res = await getAllReservations();
        setReservations(res.data);

      } catch {
        toast.error("Failed to load reservations");
      }

    };

    loadReservations();

  }, []);

  return (

    <div className="container mt-4">

      <h2 className="text-center mb-4">All Reservations</h2>

      <div className="card shadow">

        <div className="card-body">

          <table className="table table-bordered table-hover">

            <thead className="table-dark">
              <tr>
                <th>User</th>
                <th>Book</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {reservations.length === 0 ? (
                <tr>
                  <td colSpan="3" className="text-center">
                    No reservations found
                  </td>
                </tr>
              ) : (

                reservations.map((res) => (

                  <tr key={res.id}>

                    <td>{res.userName}</td>
                    <td>{res.bookTitle}</td>

                    <td>
                      {res.status === "PENDING" && (
                        <span className="badge bg-warning text-dark">
                          Pending
                        </span>
                      )}
                      {res.status === "COMPLETED" && (
                        <span className="badge bg-success">
                          Completed
                        </span>
                      )}
                      {res.status === "CANCELLED" && (
                        <span className="badge bg-danger">
                          Cancelled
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

export default AllReservationsPage;