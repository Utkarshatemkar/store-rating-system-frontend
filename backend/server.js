const express = require("express");
const cors = require("cors");

const authRoutes = require("./auth");
const adminRoutes = require("./admin");
const userRoutes = require("./user");
const storeOwnerRoutes = require("./storeOwner");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/admin", adminRoutes);
app.use("/user", userRoutes);
app.use("/owner", storeOwnerRoutes);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
