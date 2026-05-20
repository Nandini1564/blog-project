const express = require("express");
const router = express.Router();

const Blog = require("../models/Blog");

router.post("/add", async (req, res) => {
  try {
    const newBlog = new Blog(req.body);

    await newBlog.save();

    res.status(201).json({
      message: "Blog Added Successfully",
      blog: newBlog,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const blogs = await Blog.find();

    res.status(200).json(blogs);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;
router.delete("/delete/:id", async (req, res) => {
  try {
    await Blog.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Blog Deleted Successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});
router.put("/update/:id", async (req, res) => {
  try {
    const updatedBlog = await Blog.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json({
      message: "Blog Updated Successfully",
      blog: updatedBlog
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});