import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";

import { signup } from "../services/authService";
import { saveAuthData } from "../utils/AuthUtil";
import { AuthContext } from "../context/AuthContext";

function Signup() {

  const navigate = useNavigate();
  const { login } = useContext(AuthContext); //IMPORTANT

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await signup(formData);

      // Save to localStorage
      saveAuthData(res.data);

      // Update React state (VERY IMPORTANT)
      login();

      toast.success(res.data.message || "Signup successful");

      navigate("/books");

    } catch (error) {
      toast.error(
        error.response?.data?.message || "Signup failed"
      );
    }
  };

  return (
    <div className="container-fluid mt-5">
      <div className="col-md-4 mx-auto">

        <h3 className="text-center mb-4">Signup</h3>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Name"
            className="form-control mb-3"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            className="form-control mb-3"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="form-control mb-3"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button className="btn btn-success w-100">
            Signup
          </button>

        </form>

        <p className="text-center mt-3">
          Already have an account? <Link to="/">Login</Link>
        </p>

      </div>
    </div>
  );
}

export default Signup;