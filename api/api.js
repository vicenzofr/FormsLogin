const express = require("express");
const SQLiteLite = require("sqlite");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors"); //para fazer a "liberacao" das portas do front http://127.0.0.1:5500 para o back end que é http://localhost:3000
// const { PasswordCrypto } = require("./PassowordCrypto.ts");
// const { PasswordCrypto } = require("./users/PassowordCrypto.ts");
const app = express();
const port = 4000;
let db 


async function iniciarBD(){
    const fs = require("fs")
    const path = "./database"
    if(!fs.existsSync(path)) fs.mkdirSync(path)

    db = await SQLiteLite.open({
        filename: "./database/forms.db",
        driver: sqlite3.Database,
    })

  await db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL,
      password TEXT NOT NULL
    )
  `);

  console.log("Banco e tabela inicializados!");
}

iniciarBD()

app.use(cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: "Content-Type"
}))

app.use(express.json({limit: '50mb'}))

app.get("/", (res) => {
  res.send("API rodando com SQLite!");
});


app.post("/users", async(req,res) =>{
    try {
        const { email, password } = req.body;
        const dbResponse= await db.run(
            `INSERT INTO users(email, password) VALUES(?, ?)`,
            [email, password]
        )
        return res.json({ id: dbResponse.lastID, email });
    }catch (error) {
    console.error("Caught error in event handler:", error);
    return res.status(500).json({ error: "Erro ao registrar usuário" });
  }
})

// app.get("/users", async(req,res)=>{
//     const users = await db.all("SELECT * FROM users")
//     return res.json(users)

// })

app.get("/users", async (req, res) => {
    const { email } = req.query;

    try {
        const db = await open({
            filename: "./database.db",
            driver: sqlite3.Database
        });

        // procura no banco pelo email
        const user = await db.get("SELECT * FROM users WHERE email = ?", [email]);

        if (!user) {
            return res.status(404).json({ message: "Usuário não encontrado" });
        }

        // retorna só o usuário encontrado
        res.json(user);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Erro no servidor" });
    }
});


app.get("/users/:id", async (req,res)=>{
    const userID = await db.all("SELECT FROM * users WHERE id=?", req.params.id)
    return res.json(userID)
})

app.listen(port, () => {
  console.log(`http://localhost:4000`);
});
