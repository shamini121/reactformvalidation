import "./App.css";
import { useState, useContext, useEffect } from "react";
import { AdminContext } from "./AdminContext.jsx";

function App() {

  const adminDetails = useContext(AdminContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");


  
  useEffect(() => {
    if (message !== "") {
      console.log(message);
    }
  }, [message]);


  const handleLogin = (e) => {
    e.preventDefault();

    if (
      name === adminDetails.name &&
      email === adminDetails.email &&
      password === adminDetails.password
    ) {
      setMessage("Login Successful ✅");
    }
    else {
      setMessage("Incorrect Admin Credentials ❌");
    }
  };


  return (
    <div className="container">

      <div className="logo">🔐</div>

      <h2>Admin Login</h2>

      <form onSubmit={handleLogin}>

        <input
          type="text"
          placeholder="Admin Name"
          onChange={(e)=>setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Admin Email"
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Admin Password"
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button>
          Login
        </button>

      </form>

      <p className="message">{message}</p>

    </div>
  );
}

export default App;