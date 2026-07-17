const express = require("express");

const app = express();

const PORT = 3000;

app.use(express.json());

// JavaScript Array
let blogs = [
    {
        id: 1,
        title: "HTML Basics",
        content: "Learn the fundamentals of HTML."
    }
];

// Home Route
app.get("/", (req, res) => {
    res.send("Welcome to My Blog API!");
});

// GET All Blogs
app.get("/blogs", (req, res) => {
    res.json(blogs);
});

// POST New Blog
app.post("/blogs", (req, res) => {

    const { title, content } = req.body;

    if (!title || !content) {

        return res.status(400).json({
            message: "Title and Content are required."
        });

    }

    const newBlog = {

        id: blogs.length + 1,

        title,

        content

    };

    blogs.push(newBlog);

    res.status(201).json({

        message: "Blog Added Successfully!",

        blog: newBlog

    });

});

app.listen(PORT, () => {

    console.log(`Server running at http://localhost:${PORT}`);

});