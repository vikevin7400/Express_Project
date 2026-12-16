const blogModel = require("../model/blogModel");

const addBlog = async (req,resp) => {
    try {
        const {title,img, desc} = req.body
        await blogModel.create({title,img,desc})
        resp.redirect("/dashboard")
    } catch (error) {
        console.log(error);
    }
}

const addForm = async (req,resp) => {
    resp.render("add")
}

const deleteBlog = async (req,resp) => {
    try {
        await blogModel.findByIdAndDelete(req.params.id)
        resp.redirect("/dashboard")
    } catch (error) {
        console.log(error);
    }
}

const editForm = async (req,resp) => {
    try {
        const result = await blogModel.findById(req.params.id)
        resp.render("edit",{result})
    } catch (error) {
        console.log(error);
    }
}

const editBlog = async (req,resp) => {
    try {
        await blogModel.findByIdAndUpdate(req.params.id, req.body)
        resp.redirect("/dashboard")
    } catch (error) {
        console.log(error);
    }
}

module.exports = {addBlog, addForm, deleteBlog, editBlog, editForm}