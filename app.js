const express = require('express');
const { connectDB } = require('./db');
const userRouter = require('./router/userRouter');
const session = require('express-session');
const blogRouter = require('./router/blogRouter');
const methodOverride = require('method-override');

const app = express()

connectDB()

app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.set("view engine", "ejs")

app.use(session({
    secret:"test",
    resave:false,
    saveUninitialized:false
}))

app.use(methodOverride("_method"))

app.use("/",userRouter)
app.use("/",blogRouter)

app.listen(4000,()=>{
    console.log("runnningg...");
})