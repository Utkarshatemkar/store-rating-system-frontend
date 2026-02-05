import React, { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const nav = useNavigate();

    const login = async () => {
        const res = await API.post("/auth/login", { email, password });
        const user = res.data;
        localStorage.setItem("user", JSON.stringify(user));

        if (user.role === "ADMIN") nav("/admin");
        else if (user.role === "OWNER") nav("/owner");
        else nav("/user");
    };

    return (
        <div className="card">
            <h2>Login</h2>
            <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
            <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
            <button onClick={login}>Login</button>
        </div>
    );
}
export default Login;
