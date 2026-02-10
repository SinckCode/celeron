import React from 'react'
import { useNavigate } from "react-router-dom";
import "./styles.scss";

function Login() {

const navigate = useNavigate();

const handleLogin = (e) => {
  e.preventDefault();
  navigate("/home");
};

  return (
    <div className="login">
        <h1>Login</h1>
        <form>
            <input type="text" placeholder="Username" />
            <input type="password" placeholder="Password" />
            <button type="submit" onClick={handleLogin}>Login</button>
        </form>
    </div>
  )
}

export default Login
