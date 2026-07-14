const mongoose = require('mongoose');


const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        require:true,
        minLength:4,
    },

    lastName:{
        type:String

    },
    gmailId:{
        type:String,
        require:true,
        lowercase:true,
        unique:true,
        trim:true,
        },

    password:{
             type:Number
        },
    age:{
            type:Number
        },
    gender:{
            type:String
        }
}, {
    timestamps:true,
});

module.exports = mongoose.model("User",userSchema);


