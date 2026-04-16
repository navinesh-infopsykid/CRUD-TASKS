import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    title : {type : String, required : true, trim: true},
    priority: {type : String, required : true, trim: true},
    status: {type : String, required : true, trim: true},
});

module.exports = mongoose.model('Task', taskSchema);