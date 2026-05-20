// Add new blog
async function addBlog() {
  const blog = {
    title: document.getElementById("title").value,
    category: document.getElementById("category").value,
    image: document.getElementById("image").value,
    content: document.getElementById("content").value
  };

  try {
    await fetch("http://localhost:5000/api/blogs/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(blog)
    });

    alert("Blog Added Successfully");

    // clear inputs
    document.getElementById("title").value = "";
    document.getElementById("category").value = "";
    document.getElementById("image").value = "";
    document.getElementById("content").value = "";

    loadBlogs();

  } catch (error) {
    console.log(error);
    alert("Error adding blog");
  }
}


// Load all blogs
async function loadBlogs() {
  try {
    const res = await fetch("http://localhost:5000/api/blogs");
    const blogs = await res.json();

    let output = "";

    blogs.forEach(blog => {
      output += `
        <div class="blog-card">
          <h3>${blog.title}</h3>
          <p><b>Category:</b> ${blog.category}</p>

          <button onclick="editBlog('${blog._id}', '${blog.title}', '${blog.category}', '${blog.image}', \`${blog.content}\`)">
            Edit
          </button>

          <button onclick="deleteBlog('${blog._id}')">
            Delete
          </button>
        </div>
      `;
    });

    document.getElementById("blogs").innerHTML = output;

  } catch (error) {
    console.log(error);
  }
}


// Delete blog
async function deleteBlog(id) {
  try {
    await fetch(`http://localhost:5000/api/blogs/delete/${id}`, {
      method: "DELETE"
    });

    alert("Blog Deleted Successfully");

    loadBlogs();

  } catch (error) {
    console.log(error);
    alert("Error deleting blog");
  }
}


// Edit blog (FIXED VERSION)
async function editBlog(id, title, category, image, content) {

  document.getElementById("title").value = title;
  document.getElementById("category").value = category;
  document.getElementById("image").value = image;
  document.getElementById("content").value = content;

  const btn = document.getElementById("mainBtn");
  btn.innerText = "Update Blog";

  btn.onclick = async function () {

    const updatedBlog = {
      title: document.getElementById("title").value,
      category: document.getElementById("category").value,
      image: document.getElementById("image").value,
      content: document.getElementById("content").value
    };

    try {
      await fetch(`http://localhost:5000/api/blogs/update/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedBlog)
      });

      alert("Blog Updated Successfully");

      // reset button
      btn.innerText = "Add Blog";
      btn.onclick = addBlog;

      // clear inputs
      document.getElementById("title").value = "";
      document.getElementById("category").value = "";
      document.getElementById("image").value = "";
      document.getElementById("content").value = "";

      loadBlogs();

    } catch (error) {
      console.log(error);
      alert("Error updating blog");
    }
  };
}


// initial load
loadBlogs();