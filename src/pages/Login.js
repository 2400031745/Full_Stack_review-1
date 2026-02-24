import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function Login({ setRole }) {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {
        try {
            const { data } = await API.post("/auth/login", {
                email,
                password
            });

            localStorage.setItem("token", data.token);
            setRole(data.role);
            navigate(`/${data.role}`);
        } catch (error) {
            alert("Login failed");
        }
    };

    return (
        <div className="centered">
            <div className="card">
                <h1>Student Activities Portal</h1>

                <input
                    type="email"
                    placeholder="Email"
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button className="primary" onClick={handleLogin}>
                    Login
                </button>
            </div>
        </div>
    );
}

export default Login;