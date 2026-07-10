const mongoose = require("mongoose");

const connectDB = async () => {
    await mongoose.connect(
    "mongodb+srv://nituukumar1112_db_user:WLcM78Pg8g3R2GiW@newdev.gzbyxak.mongodb.net/devTinder2"
);

};


module.exports = connectDB;



