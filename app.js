const express = require('express');
const mustacheExpress = require('mustache-express');
const path = require('path')

const app = express();

app.engine("mustache", mustacheExpress());

app.set("view engine", "mustache");

app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

app.get("/users", (req, res) => {
        const users = [
        { name: "Ali", age: 22 },
        { name: "Farzeen", age: 23 },
        { name: "Huzaifa", age: 24 },
        ]
        res.render("users", {users})
})

app.get("/", (req, res) => {
    res.render("home", {
        title: "Mustache Example",
        name: "Farzeen Ali",
        course: "ADB"
    })
})

app.get("/products", (req, res) => {
        const products = [
        { name: "Mob", price: 2200 },
        { name: "Laptop", price: 2300 },
        { name: "PC", price: 2400 },
        ]
        res.render("products", {products})
})

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000')
})