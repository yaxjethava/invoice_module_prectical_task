const mongoose = require("mongoose");

mongoose.connect("mongodb://localhost:27017/invoice_module");
const db = mongoose.connection

db.once("open", (err) => {

    if (err) {
        console.log(err.message);
        return false
    }
    console.log("DB connected successfuly");
})

module.exports = db