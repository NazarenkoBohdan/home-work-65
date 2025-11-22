
app.delete("/items/:id", async (req, res) => {
    const result = await db.collection("items").deleteOne({
        _id: new ObjectId(req.params.id),
    });
    res.json(result);
});


app.delete("/items", async (req, res) => {
    const { filter } = req.body;
    const result = await db.collection("items").deleteMany(filter);
    res.json(result);
});
