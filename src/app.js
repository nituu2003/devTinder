const express = require("express");
const connectDB = require("./config/database.js");
const app = express();
const User = require("./models/user")

// CREATE THE MIDDLEWARE 
app.use(express.json());

// creat a post api req of signup
app.post("./signup", async (req,res)=>{
    //creat a new user model
   const user = new User(req.body);

    //save the user in the data base
    try{
    await user.save();
    res.send("user created succesfully!");
    
    }
    catch(err){
        res.status("error" + err.message);
    }
});

app.get("/feed",async (req,res)=>{
try {
    const users = await User.find({});
    res.send(users); 
        
 } catch(err){
        res.status(400).send("user not found");SS

    }
})


connectDB()
.then(() => {
    console.log("Database connected");
}).catch((err) => {
    console.log("Database is not connected");
    console.log(err);
});
app.listen(7777, () =>{
    console.log("server is runnig....")
})

