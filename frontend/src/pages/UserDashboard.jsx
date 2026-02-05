import React, { useEffect, useState } from "react";
import API from "../api";

function UserDashboard() {
    const user = JSON.parse(localStorage.getItem("user"));
    const [stores, setStores] = useState([]);

    useEffect(() => { loadStores(); }, []);

    const loadStores = async () => {
        const res = await API.get("/user/stores");
        setStores(res.data);
    };

    const rate = async (store_id, rating) => {
        await API.post("/user/rate", { user_id: user.id, store_id, rating });
        alert("Rating submitted");
    };

    return (
        <div>
            <h2>User Dashboard</h2>
            {stores.map(s => (
                <div className="card" key={s.id}>
                    <h3>{s.name}</h3>
                    <p>{s.address}</p>
                    <p>Overall Rating: {s.rating}</p>
                    <button onClick={() => rate(s.id, 1)}>⭐1</button>
                    <button onClick={() => rate(s.id, 2)}>⭐2</button>
                    <button onClick={() => rate(s.id, 3)}>⭐3</button>
                    <button onClick={() => rate(s.id, 4)}>⭐4</button>
                    <button onClick={() => rate(s.id, 5)}>⭐5</button>
                </div>
            ))}
        </div>
    );
}
export default UserDashboard;
