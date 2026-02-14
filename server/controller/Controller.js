const schemaTBL = require("../model/dataSchema");

module.exports.addItemData = async (req, res) => {

    try {
        console.log(req.body);
        const addedItems = await schemaTBL.create(req.body);

        return res.status(201).json({ message: "Items added !", data: addedItems });

    } catch (error) {
        return res.status(400).json({ message: "Data can't added !!", error: error.message })
    }

}

module.exports.viewAllData = async (req, res) => {
    try {

        const allData = await schemaTBL.find({});
        console.log(allData);

        return res.status(200).json({ message: "All data", data: allData })

    } catch (error) {
        return res.status(400).json({ message: "Data can't added !!", error: error.message })
    }
}

module.exports.deleteData = async (req, res) => {
    try {

        const { id } = req.params
        const deleteData = await schemaTBL.findByIdAndDelete(id);

        return res.status(200).json({ message: "item deleted !!", data: deleteData })

    } catch (error) {
        return res.status(400).json({ message: "Data can't added !!", error: error.message })
    }
}

module.exports.editData = async (req, res) => {
    try {

        const editData = req.body;
        const { id } = req.params;

        const updateData = await schemaTBL.findByIdAndUpdate(id, editData);

        if (updateData) {
            return res.status(200).json({ message: "Data updated !!", data: updateData })
        } else {
            return res.status(400).json({ message: "Data can't updated !!" })
        }
        
    } catch (error) {
        return res.status(400).json({ message: "Data can't added !!", error: error.message })
    }
}