const express = require("express");
const app = express();
const cors = require("cors");
const port = 5050;
const db = require("./config/db")
app.use(cors());

app.use(express.json())
app.use("/", require("./router/index"))

app.listen(port, (err) => {
    if (err) {

        console.log("Server cant started");
        return false;
    }

    console.log("server started on port :", port);

})