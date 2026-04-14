import express from "express";
import userRoutes from "./routes/userRoutes.js"
import path from "path"

const app = express();

app.use(express.json())

app.use(express.urlencoded({extended:true}));
app.use(express.static("public"));

app.use("/users",userRoutes)
app.get("/", (req, res) => {
    res.sendFile(path.resolve("public/register.html"))
})
app.get("/login", (req, res) => {
    res.sendFile(path.resolve("public/login.html"))
})
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000")
})