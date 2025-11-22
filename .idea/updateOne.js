
app.put("/items/:id", async (req, res) => {
    const { id } = req.params;

    const result = await db.collection("items").updateOne(
        { _id: new ObjectId(id) },
        { $set: req.body }
    );

    res.json(result);
});


app.put("/items", async (req, res) => {
    const { filter, update } = req.body;

    const result = await db.collection("items").updateMany(filter, { $set: update });
    res.json(result);
});


app.put("/items/replace/:id", async (req, res) => {
    const { id } = req.params;

    const result = await db.collection("items").replaceOne(
        { _id: new ObjectId(id) },
        req.body
    );

    res.json(result);
});
