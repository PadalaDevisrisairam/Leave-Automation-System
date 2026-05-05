const {app} =require("./app.js");
const mongoose = require("mongoose")

mongoose.connect("mongodb+srv://sairam:Devi+123@cluster0.intc3b6.mongodb.net/leaveautomationsystem?appName=Cluster0")
        .then((req,res)=>
        {
            console.log("MangoDB connected");
        })
let port = 3000;
app.listen(port,(req,res)=>
{
    console.log(`Server is listening on port ${port}`);
    
})
