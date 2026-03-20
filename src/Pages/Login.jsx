import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";


// import { setToken } from "../utils/tokenHelper";
import { saveAuthData } from "../utils/AuthUtil";

import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { login } from "../services/authService";

function Login() {
const { login: loginContext } = useContext(AuthContext);

  const navigate = useNavigate();

  const [formData,setFormData] = useState({
    email:"",
    password:""
  });

  const handleChange = (e)=>{
    setFormData({
      ...formData,
      [e.target.name]:e.target.value
    });
  };

  const handleSubmit = async (e)=>{
    e.preventDefault();

    try{

      const res = await login(formData);
      console.log(res);

      // setToken(res.data.token);
      saveAuthData(res.data);

      loginContext();

      const message = res.data.message || "Login successful";

      toast.success(message);

      navigate("/books");

    }catch(error){

      const message =
        error.response?.data?.message || "Invalid email or password";

      toast.error(message);
    }
  };

  return (

    <div className="container-fluid mt-5">

      <div className="col-md-4 mx-auto">

        <h3 className="text-center mb-4">Login</h3>

        <form onSubmit={handleSubmit}>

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

          <button className="btn btn-primary w-100">
            Login
          </button>

          {/* <button
  type="button"
  className="btn btn-outline-dark w-100 mt-3"
  onClick={() => {
    window.location.href =
      "http://localhost:8080/oauth2/authorization/google";
  }}
>
  Continue with Google
</button> */}

        </form>

        <p className="text-center mt-3">
          Don't have an account? <Link to="/signup">Signup</Link>
        </p>

      </div>

    </div>
  );
}

export default Login;