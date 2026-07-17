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
            </div>
        `;

    });

}

loadBlogs();