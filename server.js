const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let blogs = [
    {
        id: 1,
        title: "HTML Basics",
        content: "Learn the fundamentals of HTML."
    },
    {
        id: 2,
        title: "CSS Fundamentals",
        content: "Learn modern CSS styling."
    },
    {
        id: 3,
        title: "JavaScript",
        content: "DOM Manipulation and Events."
    }
];

// GET All Blogs
app.get("/blogs", (req, res) => {
    res.json(blogs);
});

// POST Blog
app.post("/blogs", (req, res) => {

    const { title, content } = req.body;

    const newBlog = {
        id: blogs.length + 1,
        title,
        content
    };

    blogs.push(newBlog);

    res.status(201).json(newBlog);

});

// ✅ PUT (Edit Blog)
app.put("/blogs/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const blog = blogs.find(b => b.id === id);

    if (!blog) {

        return res.status(404).json({
            message: "Blog Not Found"
        });

    }

    blog.title = req.body.title;
    blog.content = req.body.content;

    res.json({
        message: "Blog Updated Successfully",
        blog
    });

});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});