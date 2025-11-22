import express from "express";
import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const app = express();


const client = new MongoClient(process.env.MONGO_URI);
let db;

async function connectDB() {
    await client.connect();
    db = client.db(process.env.DB_NAME);
    console.log("MongoDB Connected");
}

connectDB();

app.get("/items", async (req, res) => {
    try {
        const items = await db.collection("items").find({}).toArray();
        res.json(items);
    } catch (err) {
        res.status(500).json({ error: "Database error" });
    }
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
