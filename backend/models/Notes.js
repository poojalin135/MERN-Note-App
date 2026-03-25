const mongoose = require('mongoose');


const NotesSchema = mongoose.Schema({
    title:String,
    content:String
},{
    timestamps :true
});

 let Notes = mongoose.model('Notes',NotesSchema);


 module.exports = Notes;