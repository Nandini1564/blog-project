console.log("SCRIPT LOADED SUCCESSFULLY");
const blogContainer = document.getElementById("blog-container");

let allBlogs = [];

// Fetch blogs from backend
async function fetchBlogs() {
  try {
    console.log("Fetching blogs...");

    const response = await fetch("http://localhost:5000/api/blogs");

    const blogs = await response.json();

    console.log("Blogs received:", blogs);

    allBlogs = blogs;

    displayBlogs(blogs);

  } catch (error) {
    console.log("Error fetching blogs:", error);
  }
}

// Display blogs on UI
function displayBlogs(blogs) {
  blogContainer.innerHTML = "";

  blogs.forEach((blog) => {
    blogContainer.innerHTML += `
      <div class="blog-card">

        <img src="${blog.image}" alt="blog image" />

        <h2>${blog.title}</h2>

        <p><b>${blog.category}</b></p>

        <p>${blog.content ? blog.content.substring(0, 100) : ""}...</p>

        <button onclick="openBlog('${blog._id}')">
  Read More
</button>

      </div>
    `;
  });
}

// Filter blogs
function filterBlogs(category) {
  if (category === "All") {
    displayBlogs(allBlogs);
  } else {
    const filtered = allBlogs.filter(
      (blog) => blog.category === category
    );

    displayBlogs(filtered);
  }
}

// Open full blog page
function openBlog(id) {
  window.location.href = `blog.html?id=${id}`;
}

// Initial load
fetchBlogs();