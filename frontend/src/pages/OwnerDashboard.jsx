import React, { useEffect, useState } from "react";
import API from "../api";

function OwnerDashboard() {
    const user = JSON.parse(localStorage.getItem("user"));
    const [list, setList] = useState([]);
    const [avg, setAvg] = useState(0);

    useEffect(() => { loadData(); }, []);

    const loadData = async () => {
        const r1 = await API.get(`/owner/dashboard/${user.id}`);
        const r2 = await API.get(`/owner/average/${user.id}`);
        setList(r1.data);
        setAvg(r2.data.avgRating);
    };

    return (
        <div>
            <h2>Store Owner Dashboard</h2>
            <div className="card">Average Rating: {avg}</div>

            <div className="card">
                <h3>Users Who Rated</h3>
                <table>
                    <tr><th>User</th><th>Rating</th></tr>
                    {list.map((u, i) => (
                        <tr key={i}>
                            <td>{u.name}</td>
                            <td>{u.rating}</td>
                        </tr>
                    ))}
                </table>
            </div>
        </div>
    );
}
export default OwnerDashboard;
