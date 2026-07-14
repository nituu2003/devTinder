// const mongoose = require("mongoose");

// const connectDB = async () => {
//     await mongoose.connect(
//     "mongodb+srv://nitink252502_db_user:LQ7SWcPHOI4W05BS@devtinder.crxzxow.mongodb.net/devTinder"
// );

// };


// module.exports = connectDB;

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://nitink252502_db_user:LQ7SWcPHOI4W05BS@devtinder.crxzxow.mongodb.net/devTinder"
    );

    console.log("✅ Database Connected");
  } catch (err) {
    console.error(err);
    console.error("❌ Database Error");
    console.error(err);
  }
};

module.exports = connectDB;









