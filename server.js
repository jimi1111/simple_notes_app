const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static("public"));

const db = new sqlite3.Database("database.db");

db.run(`CREATE TABLE IF NOT EXISTS users(
    id INTEGER PRIMARY KEY,
    username TEXT,
    password TEXT
)`);

db.run(`CREATE TABLE IF NOT EXISTS notes(
    id INTEGER PRIMARY KEY,
    userId INTEGER,
    note TEXT
)`);

app.post("/register", async (req,res)=>{
    const {username,password} = req.body;

    const hash = await bcrypt.hash(password,10);

    db.run(
        "INSERT INTO users(username,password) VALUES (?,?)",
        [username,hash],
        function(err){
            if(err) return res.send("Error");
            res.send("User created");
        }
    );
});

app.post("/login", (req,res)=>{
    const {username,password} = req.body;

    db.get(
        "SELECT * FROM users WHERE username=?",
        [username],
        async (err,user)=>{

            if(!user) return res.send("User not found");

            const valid = await bcrypt.compare(password,user.password);

            if(!valid) return res.send("Wrong password");

            const token = jwt.sign({id:user.id},"secret");

            res.json({token});
        }
    );
});

app.post("/notes",(req,res)=>{
    const {note,userId} = req.body;

    db.run(
        "INSERT INTO notes(userId,note) VALUES (?,?)",
        [userId,note],
        function(err){
            if(err) return res.send("Error");
            res.send("Saved");
        }
    );
});

app.get("/notes/:userId",(req,res)=>{
    db.all(
        "SELECT * FROM notes WHERE userId=?",
        [req.params.userId],
        (err,rows)=>{
            res.json(rows);
        }
    );
});

app.listen(3000,()=>{
    console.log("Server running on port 3000");
});

app.delete("/notes/:id",(req,res)=>{

db.run(
"DELETE FROM notes WHERE id=?",
[req.params.id],
function(err){

if(err) return res.send("Error");

res.send("Deleted");

});

});