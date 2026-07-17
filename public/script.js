async function loadBlogs() {

    const response = await fetch("/blogs");

    const blogs = await response.json();

    const container = document.getElementById("blogContainer");

    container.innerHTML = "";

    blogs.forEach(blog => {

        container.innerHTML += `
            <div class="card">
                <h2>${blog.title}</h2>
                <p>${blog.content}</p>

                <button onclick="editBlog(${blog.id})" class="btn-primary">
                    Edit
                </button>

            </div>
        `;

    });

}

loadBlogs();

async function editBlog(id) {

    const newTitle = prompt("Enter New Blog Title");

    const newContent = prompt("Enter New Blog Content");

    if (!newTitle || !newContent) {

        alert("Title and Content are required.");

        return;

    }

    await fetch(`/blogs/${id}`, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            title: newTitle,
            content: newContent
        })

    });

    loadBlogs();

}