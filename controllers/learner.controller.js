const mongoose = require("mongoose");
const learnerModel = require("../models/learners.model");

//API LOGICS

//GET API

const getLearners = async (req, res) => {
    try {
        const allLearners = await learnerModel.find();

        //validation
        if (allLearners.length === 0) {
            return res.status(404).json({ message: "No Learners available" })
        }
        return res.status(200).json(allLearners);

    } catch (err) {
        res.status().json({ message: "Learners fetch failed" })
    }
};

//POST API

const createLearners = async (req, res) => {
    try {
        const { title, age, description, status } = req.body;

        //validation
        if (!title || title.trim() === "") {
            res.status(400).json({ message: "Title is required" })
        }
        if (!age) {
            res.status(400).json({ message: "Age is required" })
        }
        if (!description || description.trim() === "") {
            res.status(400).json({ message: "Description is required" })
        }
        if (!status || status.trim() === "") {
            res.status(400).json({ message: "Status is required" })
        }

        const create = await learnerModel.create({ title, age, description, status })
        res.status(201).json({ message: "Learner's data created" })

    } catch (err) {
        res.status(500).json({ message: "Learner's creation failed" })
    }
};

//PUT API

const updateLearners = async (req, res) => {
    try {
        const { id } = req.params;
        //validation (when the ID format is wrong)

        if (!mongoose.Types.ObjectId.isValid(id)) {
            res.status(400).json({ message: "Invalid ID" })
        }

        const update = await learnerModel.findByIdAndUpdate(
            req.params.id, req.body, { new: true }
        );

        //validation
        if (!update) {
            return res.status(404).json({
                message: "Learner not found"            //Valid ID but no task exists
            });
        }

        res.status(200).json(update)
    } catch (err) {
        res.status(500).json({ message: "Learner's updation failed" })
    }
};

//DELETE API


const deleteLearner = async (req, res) => {

    try {
        const remove = await learnerModel.findByIdAndDelete(
            req.params.id
        )
        if (!remove) {
            return res.status(404).json({ message: "Learner not found" });
        }
        res.status(200).json({ message: "Learner deleted successfully" })


    } catch (err) {
        res.status(500).json({ message: "Deletion failed" })
    }
};


module.exports = { getLearners, createLearners, updateLearners, deleteLearner };
