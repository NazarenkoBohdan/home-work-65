app.use(express.json());


app.post("/items", async (req, res) => {
    try {
        const result = await db.collection("items").insertOne(req.body);
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: "Insert error" });
    }
});


app.post("/items/many", async (req, res) => {
    try {
        const result = await db.collection("items").insertMany(req.body);
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: "InsertMany error" });
    }
});
