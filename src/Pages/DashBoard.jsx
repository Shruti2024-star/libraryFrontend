import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Dashboard() {

  const { user, role } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    

    
<>


<div
  className="position-relative"
  style={{
    width: "100vw",
    marginLeft: "calc(-50vw + 50%)" // makes it full width even inside container
  }}
>
  <img
    src="https://t4.ftcdn.net/jpg/19/40/63/17/360_F_1940631757_Dx5X079jtzjW8xC1uzljMB9v8ralZj61.jpg"  // replace with your image
    alt="Library Banner"
    className="w-100"
    style={{
      height: "40vh",
      objectFit: "cover"
    }}
  />

  {/* OVERLAY */}
  <div
    className="position-absolute top-50 start-50 translate-middle text-center text-white"
    style={{
      backgroundColor: "rgba(0,0,0,0.5)",
      padding: "20px 40px",
      borderRadius: "10px"
    }}
  >
    <h1 className="fw-bold mb-2">
      Welcome, {user?.name} 👋
    </h1>
    <p className="mb-0">
      Role: {role}
    </p>
  </div>
</div>
    <div className="container mt-5 pt-3">



      <div className="row g-4">

        {/* ================= COMMON (ALL USERS) ================= */}
        <div className="col-md-4">
          <div className="card shadow h-100 text-center p-3">
            <h5>📚 All Books</h5>
            <button
              className="btn btn-primary mt-3"
              onClick={() => navigate("/books")}
            >
              View Books
            </button>
          </div>
        </div>

        {/* ================= USER FEATURES ================= */}
        {role === "USER" && (

          <>
            <div className="col-md-4">
              <div className="card shadow h-100 text-center p-3">
                <h5>📖 My Borrowed Books</h5>
                <button
                  className="btn btn-success mt-3"
                  onClick={() => navigate("/my-books")}
                >
                  View My Books
                </button>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card shadow h-100 text-center p-3">
                <h5>📌 My Reservations</h5>
                <button
                  className="btn btn-warning mt-3"
                  onClick={() => navigate("/my-reservations")}
                >
                  View Reservations
                </button>
              </div>
            </div>
          </>
        )}

        {/* ================= ADMIN FEATURES ================= */}
        {role === "ADMIN" && (

          <>
            <div className="col-md-4">
              <div className="card shadow h-100 text-center p-3">
                <h5>➕ Add Book</h5>
                <button
                  className="btn btn-success mt-3"
                  onClick={() => navigate("/books/add")}
                >
                  Add Book
                </button>
              </div>
            </div>



            <div className="col-md-4">
              <div className="card shadow h-100 text-center p-3">
                <h5>📊 All Issue Records</h5>
                <button
                  className="btn btn-dark mt-3"
                  onClick={() => navigate("/all-issues")}
                >
                  View Issues
                </button>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card shadow h-100 text-center p-3">
                <h5>📌 All Reservations</h5>
                <button
                  className="btn btn-secondary mt-3"
                  onClick={() => navigate("/all-reservations")}
                >
                  View Reservations
                </button>
              </div>
            </div>

            <div className="col-md-4">
  <div className="card shadow h-100 text-center p-3">
    <h5>👥 All Users</h5>
    <button
      className="btn btn-info mt-3"
      onClick={() => navigate("/all-users")}
    >
      View Users
    </button>
  </div>
</div>
          </>
        )}

        {/* ================= LIBRARIAN FEATURES ================= */}
        {role === "LIBRARIAN" && (

          <>
            <div className="col-md-4">
              <div className="card shadow h-100 text-center p-3">
                <h5>➕ Add Book</h5>
                <button
                  className="btn btn-success mt-3"
                  onClick={() => navigate("/books/add")}
                >
                  Add Book
                </button>
              </div>
            </div>
          </>
        )}

      </div>

    </div>
    </>

  );

}

export default Dashboard;