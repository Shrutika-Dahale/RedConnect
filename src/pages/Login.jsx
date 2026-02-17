import { useState } from "react";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";
import {createUserWithEmailAndPassword,signInWithEmailAndPassword,} from "firebase/auth";
import "./Login.css"

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false); 
  const [error, setError] = useState(""); 
  const navigate = useNavigate();

   

   const handleSignup = async () => {
     setError("");
    if (!email || !password) {
      setError("Please enter email and password.");
      return;
    }

    if (password.length < 6) {
     setError("Password must be at least 6 characters.");
      return;
    }

    try {
      setLoading(true); // ✅ prevent double click
      await createUserWithEmailAndPassword(auth, email, password);
      navigate("/donor-form");
    } catch (err) {
      setError("Something went wrong. Please try again."); // ✅ friendly message
    } finally {
      setLoading(false); // ✅ reset loading
    }
  };

  return (
    
  <div className="Login-container"> 
    <div className="Login-card">  
      <h1>Create Account</h1>

      <input
        type="email"
        placeholder="Enter Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Enter Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />
       {error && <p className="error-message">{error}</p>}
       <button onClick={handleSignup}disabled={loading}>
          {loading ? "Creating Account..." : "Sign Up"}
          </button>
    </div>
  </div>

  );
}

export default Login;