const express = require("express");
const router = express.Router();
const Ctrl = require("../controller/Controller");


router.get("/", Ctrl.viewAllData);
router.post("/addItemData", Ctrl.addItemData);
router.delete("/deleteData/:id", Ctrl.deleteData);
router.put("/update/:id", Ctrl.editData);

module.exports = router