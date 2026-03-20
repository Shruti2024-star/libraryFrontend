import { useEffect, useState, useContext } from "react";
import { getUserReservations, cancelReservation } from "../services/reservationService";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";

function MyReservationsPage() {

  const { user } = useContext(AuthContext);
  const [reservations, setReservations] = useState([]);

  useEffect(() => {

    const loadReservations = async () => {

      try {

        const res = await getUserReservations(user.id);
        setReservations(res.data);

      } catch {
        toast.error("Failed to load reservations");
      }

    };

    loadReservations();

  }, [user.id]);

  const handleCancel = async (id) => {

    try {

      await cancelReservation(id);
      toast.success("Reservation cancelled");

      // refresh list
      setReservations((prev) =>
        prev.filter((r) => r.id !== id)
      );

    } catch {
      toast.error("Cancel failed");
    }

  };

  return (

    <div className="container mt-4">

      <h2 className="text-center mb-4">My Reservations</h2>

      <div className="card shadow">

        <div className="card-body">

          <table className="table table-bordered table-hover">

            <thead className="table-dark">
              <tr>
                <th>Book</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {reservations.length === 0 ? (
                <tr>
                  <td colSpan="3" className="text-center">
                    No reservations
                  </td>
                </tr>
              ) : (

                reservations.map((res) => (

                  <tr key={res.id}>

                    <td>{res.bookTitle}</td>

                    <td>
                      <span className="badge bg-warning text-dark">
                        {res.status}
                      </span>
                    </td>

                    <td>

                      {res.status === "PENDING" && (
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleCancel(res.id)}
                        >
                          Cancel
                        </button>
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

export default MyReservationsPage;