const express = require('express');
const { addForm, addBlog, deleteBlog, editForm, editBlog } = require('../controller/blogController');

const blogRouter = express.Router()

blogRouter.get("/addBlog", addForm)
blogRouter.post("/addBlog",addBlog)

blogRouter.delete("/delete/:id",deleteBlog)

blogRouter.get("/update/:id",editForm)
blogRouter.patch("/update/:id", editBlog)

module.exports = blogRouter