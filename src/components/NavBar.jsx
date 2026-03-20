import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { useState } from "react";
// import { useNavigate } from "react-router-dom";


function Navbar() {
  const { user, role, isAuthenticated, logout } = useContext(AuthContext);
  const [keyword, setKeyword] = useState("");
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-md navbar-dark bg-dark fixed-top">
      <div className="container-fluid">

        <Link className="navbar-brand" to="/dashboard">
          Library Management
        </Link>

        {/*  HAMBURGER (ONLY FOR SMALL SCREENS) */}
        <button
          className="navbar-toggler d-md-none"
          type="button"
          data-bs-toggle="offcanvas"
          data-bs-target="#offcanvasNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* NORMAL NAVBAR (≥ md) */}
        <div className="collapse navbar-collapse d-none d-md-flex">

          <ul className="navbar-nav me-auto">

            {isAuthenticated && (
              <li className="nav-item">
                <Link className="nav-link" to="/dashboard">Dashboard</Link>
              </li>
            )}

          </ul>

          {/*  SEARCH */}
<form
  className="d-flex align-items-center me-3"
  role="search"
  onSubmit={(e) => {
    e.preventDefault();
    navigate(`/books?search=${keyword}`);
  }}
>
  <input
    className="form-control form-control-sm me-2"
    type="search"
    placeholder="Search books..."
    value={keyword}
    onChange={(e) => setKeyword(e.target.value)}
  />

  <button className="btn btn-outline-light btn-sm">
    Search
  </button>
</form>
          

          {/* AUTH */}
          {isAuthenticated ? (
            <>
              <span className="text-white me-3">
                Welcome {user?.name || "User"}
              </span>
              <button className="btn btn-danger btn-sm " onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link className="nav-link text-white" to="/">Login</Link>
              <Link className="nav-link text-white ms-2" to="/signup">Signup</Link>
            </>
          )}
        </div>

        {/* OFFCANVAS (ONLY FOR SMALL SCREENS) */}
        <div
          className="offcanvas offcanvas-end text-bg-dark d-md-none"
          tabIndex="-1"
          id="offcanvasNavbar"
        >
          <div className="offcanvas-header">
            <h5>Menu</h5>
            <button
              type="button"
              className="btn-close btn-close-white"
              data-bs-dismiss="offcanvas"
            ></button>
          </div>

          <div className="offcanvas-body">

            <ul className="navbar-nav">

              {isAuthenticated && (
                <li className="nav-item">
                  <Link className="nav-link" to="/dashboard" data-bs-dismiss="offcanvas">
                    Dashboard
                  </Link>
                </li>
              )}

              {role === "ADMIN" && (
                <li className="nav-item">
                  <Link className="nav-link" to="/users" data-bs-dismiss="offcanvas">
                    Users
                  </Link>
                </li>
              )}

              {(role === "ADMIN" || role === "LIBRARIAN") && (
                <li className="nav-item">
                  <Link className="nav-link" to="/books" data-bs-dismiss="offcanvas">
                    Books
                  </Link>
                </li>
              )}

            </ul>

            {/*SEARCH */}
            <form className="d-flex mt-3">
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search books"
              />
              <button className="btn btn-success">Search</button>
            </form>

            <hr />

            {/* AUTH */}
            {isAuthenticated ? (
              <>
                <p>Welcome {user?.name || "User"}</p>
                <button
                  className="btn btn-danger w-100"
                  onClick={handleLogout}
                  data-bs-dismiss="offcanvas"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link className="btn btn-outline-light w-100 mb-2" to="/" data-bs-dismiss="offcanvas">
                  Login
                </Link>
                <Link className="btn btn-outline-light w-100" to="/signup" data-bs-dismiss="offcanvas">
                  Signup
                </Link>
              </>
            )}

          </div>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;