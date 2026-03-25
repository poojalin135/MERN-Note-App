const express = require('express');
const { getAllNotes, ctreateNotes, editNotes, deleteNote, getNotesById } = require('../controllers/notes_controller');
const router = express.Router();



router.get('/',getAllNotes);
router.get('/:id',getNotesById)
router.post('/',ctreateNotes);
router.put('/:id',editNotes);
router.delete('/:id',deleteNote);


module.exports=router;