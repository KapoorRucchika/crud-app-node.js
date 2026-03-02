const express = require("express");
const app = express();
const path = require("path");
const userModel = require("./models/user");
const { name } = require("ejs");
const { model } = require("mongoose");

app.set("view engine","ejs");
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));


app.get("/",(req,res)=>{
  res.render("index");
})

app.get("/read",async (req,res)=>{
  let users = await userModel.find();
  res.render("read",{user : users});
})

app.post("/create",async (req,res)=>{
  await userModel.create({
    name:req.body.name,
    email:req.body.email,
    Image:req.body.image
  })
  res.redirect("/")
})

app.get("/delete/:userId",async (req,res)=>{
  await userModel.findByIdAndDelete({_id:req.params.userId});
  res.redirect("/read");
})

app.get("/edit/:userid",async(req,res)=>{
  let users = await userModel.findOne({_id:req.params.userid})
  res.render("edit",{users});
})

app.post("/update/:userId",async (req,res)=>{
  await userModel.findByIdAndUpdate({_id:req.params.userId},
    {name:req.body.name,
    email:req.body.email,
    image:req.body.image
    }, {new:true})
  res.redirect("/read");
})

app.listen(3000);