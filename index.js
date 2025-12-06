const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const Chat = require("./models/chat.js");
const methodOverride = require("method-override");

app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,"public")))
app.use(express.urlencoded({extended: true }));
app.use(methodOverride("_method"));

main()
.then(() => {
    console.log("connection successful");
})
.catch((err) => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}




// // Example: creating a new chat document
// let chat1 = new Chat({
//     from: "Alice",          
//     to: "Bob",             
//     msg: "Hello Bob!",    
//     created_at: new Date() 
// });

// // Save to database
// chat1.save()
//     .then((res) => {
//         console.log(res);
//     });
    

app.get("/",(req,res)=>{
    res.render("root.ejs");
})

app.post("/chats",(req,res)=>{
    let {from,to,msg} = req.body;
    let newChat = new Chat({
        from: from,
        to: to,
        msg: msg,
        created_at: new Date()
    });
    //console.log(newChat);
    newChat.save()
    .then((res)=>{
        console.log("chat saved");
    })
    .catch((err)=>{
        console.log(err); //if we use then, then no need to use await we alredy await
    });
    res.redirect("/chats");
});

app.get("/chats",async (req,res)=>{
    let chats = await Chat.find();           /*chat.find is a function which brings data from databse it is a async function it returns promise
                                      so we have to await and await keyword is used in async function so we have to callback function as async */
   //console.log(chats);
   res.render("index.ejs",{chats});
   })

app.get("/chats/new",(req,res) =>{
  res.render("new.ejs");
});


//EDIT ROUTE
app.get("/chats/:id/edit",async (req,res)=>{
    let{id}=req.params;
    let chat = await Chat.findById(id);
    res.render("edit.ejs",{chat});
})


//UPDATE ROUTE
app.put("/chats/:id",async (req,res)=>{
    let {id} = req.params;
    let {msg : newMsg} = req.body;
    let updatedmsg = await Chat.findByIdAndUpdate(id,{msg : newMsg},
        {
           runValidators:true, new: true
        }
    );
    
    res.redirect("/chats");
});


//DELETE ROUTE
app.delete("/chats/:id",async (req,res)=>{
    let {id} =req.params;
    let deletedChat = await Chat.findByIdAndDelete(id);
    res.redirect("/chats");
});


app.listen(8080 , ()=>{
    console.log("server is listening port 8080")
});