const Notes = require("../models/Notes");

// access all notes
module.exports.getAllNotes = async function(req,res){
  let allNotes = await Notes.find();
  res.status(200).json({
    message:'all notes fetched successfully',
    notes : allNotes
  })
}

// to see notes  in details
module.exports.getNotesById = async function(req,res){
  let id = req.params.id;
  let note = await Notes.findById(id);
  res.status(200).json({
    message: "Notes fetched successfully",
    note : note
  })
}

// create note 
module.exports.ctreateNotes = async function(req,res){
   const formData= req.body;
   let createdNote = await Notes.create({
       title : formData.title,
       content :formData.content
   })
   res.status(201).json({
    messsage :'Note create successfully',
    note : createdNote
   })

}
// to updates the notes
module.exports.editNotes = async function(req,res){
    const id = req.params.id;
    const updatedData = req.body;

    let updated  = await Notes.findByIdAndUpdate(id , updatedData , {new: true});
    res.status(200).json({
        message : "Note updated successfully",
        note: updated
    })
}
//  to delete the Notes 
module.exports.deleteNote = async function (req,res) {
     let id = req.params.id;
     let deleted = await Notes.findByIdAndDelete(id);
     res.status(200).json({
        message : "Note delete successfully",
        note : deleted
     })
}