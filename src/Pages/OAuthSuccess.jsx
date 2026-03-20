import { useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { setToken } from "../utils/tokenHelper";
import { saveAuthData } from "../utils/AuthUtil";
import { AuthContext } from "../context/AuthContext";

function OAuthSuccess() {

  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
useEffect(() => {

  const params = new URLSearchParams(window.location.search);

  const token = params.get("token");
  const id = params.get("id");
  const name = params.get("name");
  const role = params.get("role");

  if (!token || !id) return; // ✅ prevent second run

  setToken(token);

  saveAuthData({
    id: Number(id),
    name,
    role
  });

  console.log("Saved:", { id, name, role });

  login();

  window.history.replaceState({}, document.title, "/oauth-success");

  navigate("/dashboard");

}, []);

  return <h3 className="text-center mt-5">Logging in...</h3>;
}

export default OAuthSuccess;