require("dotenv").config();
const path = require("path");
const express = require("express");
const mongoose = require("mongoose");
const userRoute = require('./routes/user');
const blogRoute = require('./routes/blog')
const cookieParser = require("cookie-parser");
const Blog = require("./models/blog");
const { checkForAuthenticationCookie } = require("./middlewares/authentication");



const app = express();
const port = process.env.PORT || 8000;

mongoose.connect('process.env.MONGO_URL').then(console.log("MongoDB connected"))

app.set("view engine" , "ejs");
app.set("views", path.resolve("./views"))
app.use(express.urlencoded({extended : false}));
app.use(cookieParser());
app.use(checkForAuthenticationCookie("token"));
app.use(express.static(path.resolve("./public")));
app.use((req, res, next)=>{
    res.locals.user = req.user;
    next();
})

app.use((req, res, next)=>{
    console.log("req.user = " , req.user);
    res.locals.user = req.user;
    next();
});

app.get("/" , async(req,res)=>{
    const allBlogs = await (await Blog.find({}));
    res.render("home", {
        user : req.user,
        blogs : allBlogs,
    });
});
app.use("/user" , userRoute);
app.use("/blog" , blogRoute);

app.listen(port , ()=>{
    console.log(`Server connected at port : ${port}`)
})