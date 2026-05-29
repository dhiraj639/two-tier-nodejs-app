const express = require("express");
const db = require("./db");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.set("view engine", "ejs");

app.get("/", (req, res) => {

    db.query(
        "SELECT * FROM messages ORDER BY id DESC",
        (err, results) => {

            if (err) {
                return res.send(err);
            }

            res.render("index", {
                messages: results
            });
        }
    );
});

app.post("/submit", (req, res) => {

    const { name, message } = req.body;

    db.query(
        "INSERT INTO messages(name,message) VALUES(?,?)",
        [name, message],
        (err) => {

            if (err) {
                return res.send(err);
            }

            res.redirect("/");
        }
    );
});

app.listen(3000, () => {
    console.log("Application running on port 3000");
});