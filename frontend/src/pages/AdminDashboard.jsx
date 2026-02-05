import React, { useEffect, useState } from "react";
import API from "../api";

function AdminDashboard() {
    const [stats, setStats] = useState({});
    const [users, setUsers] = useState([]);
    const [stores, setStores] = useState([]);
    const [name, setName] = useState("");
    const [address, setAddress] = useState("");
    const [owner, setOwner] = useState("");

    useEffect(() => { loadData(); }, []);

    const loadData = async () => {
        setStats((await API.get("/admin/stats")).data);
        setUsers((await API.get("/admin/users")).data);
        setStores((await API.get("/admin/stores")).data);
    };

    const addStore = async () => {
        await API.post("/admin/addStore", { name, address, owner_id: owner });
        loadData();
    };

    return (
        <div>
            <div className="card">
                <h2>Admin Dashboard</h2>
                <p>Total Users: {stats.users}</p>
                <p>Total Stores: {stats.stores}</p>
                <p>Total Ratings: {stats.ratings}</p>
            </div>

            <div className="card">
                <h3>Add Store</h3>
                <input placeholder="Store Name" onChange={e => setName(e.target.value)} />
                <input placeholder="Address" onChange={e => setAddress(e.target.value)} />
                <input placeholder="Owner ID" onChange={e => setOwner(e.target.value)} />
                <button onClick={addStore}>Add Store</button>
            </div>

            <div className="card">
                <h3>Stores</h3>
                <table>
                    <tr><th>Name</th><th>Address</th><th>Rating</th></tr>
                    {stores.map(s => (
                        <tr key={s.id}>
                            <td>{s.name}</td>
                            <td>{s.address}</td>
                            <td>{s.rating}</td>
                        </tr>
                    ))}
                </table>
            </div>

            <div className="card">
                <h3>Users</h3>
                <table>
                    <tr><th>Name</th><th>Email</th><th>Address</th><th>Role</th></tr>
                    {users.map(u => (
                        <tr key={u.id}>
                            <td>{u.name}</td>
                            <td>{u.email}</td>
                            <td>{u.address}</td>
                            <td>{u.role}</td>
                        </tr>
                    ))}
                </table>
            </div>
        </div>
    );
}
export default AdminDashboard;
