const mongoose = require("mongoose");

//Schema
const learnerSchema = new mongoose.Schema({

    title: {
        type: String,
        required :true
    },
    age:{
        type: Number,
        required : true
    },
    description: {
        type : String,
        required : true
    },
    status: {
        type :String,
        enum :["not-started","in-progress","completed"],
        default:"not-started"
    }
});

//Models

const learner = mongoose.model("learner",learnerSchema);

module.exports = learner;