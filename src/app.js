const express = require("express");
const connectDB = require("./config/database.js");
const app = express();
const User = require("./models/user")

// creat a post api req of signup
app.post("./signup", async (req,res)=>{
    //creat a new user model
    const User = new User({
        firstName: "Nitin",
        lastName: "Singh",
        emailId: "nitin@123",
        password: "nitin@9690"
    });

    //save the user in the data base
    try{
    await user.save();
    res.send("user created succesfully!");
    
    }
    catch(err){
        res.status("error" + err.message);
    }
});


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

