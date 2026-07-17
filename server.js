const express = require("express");

const app = express();

const PORT = 3000;

app.use(express.json());

// Home Route
app.get("/", (req, res) => {
    res.send("Welcome to My Express Server!");
});

// GET Route
app.get("/blogs", (req, res) => {
    res.json([
        {
            id: 1,
            title: "HTML Basics"
        },
        {
            id: 2,
            title: "CSS Fundamentals"
        },
        {
            id: 3,
            title: "JavaScript DOM"
        }
    ]);
});

// POST Route
app.post("/blogs", (req, res) => {

    const newBlog = req.body;

    res.status(201).json({
        message: "Blog Added Successfully",
        blog: newBlog
    });

});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});