const express = require("express");
const router = express.Router()

const learnerController = require("../controllers/learner.controller");

router.get("/",learnerController.getLearners);
router.post("/create",learnerController.createLearners);
router.put("/:id",learnerController.updateLearners);
router.delete("/:id",learnerController.deleteLearner);


module.exports = router;
