const express = require('express');
const connectDB = require('./config/dbConnection');
const app = express();
const cors = require('cors');

app.use(cors());   //permition de raha hai ki tum data leke jao

app.use(express.json());
app.use(express.urlencoded({extended:true}))

connectDB();

app.get('/health',function(req,res){
    res.send("OK")
});

app.use('/api/note',require('./routes/notes_routes'));

app.listen(3000,function(){
    console.log("server is running on port 3000")
})