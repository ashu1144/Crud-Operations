

const express = require("express")
const mongoose = require("mongoose")
const cors =require("cors")
const app = express();
const userModel = require('./userData');
app.use(cors()) 
mongoose.connect('mongodb://127.0.0.1:27017/userDetails')
app.use(express.json()); // MUST be here before routes
 
app.post('/users',async(req,res)=>{
    console.log(req.body)
    const user = await userModel.create(req.body);
    res.json(user);
})
app.get('/users', async (req, res) => {
    const users = await userModel.find();
    res.json(users);
});
app.put('/users/:id', async (req, res) => {
    const user = await userModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(user);
});

app.delete('/users/:id', async (req, res) => {
    const user = await userModel.findByIdAndDelete(req.params.id);
    res.json(user);
});


app.listen(5000,()=>{
    console.log("main chal rha hoon")
})