const express=require("express");
const dotenv=require("dotenv")
const mongoose=require("mongoose")
const bodyParser = require("body-parser");

const employeeRoutes=require('./routes/employeeRoutes');

const app=express();
const PORT=5000;


app.use(bodyParser.json())
dotenv.config();

                                  
mongoose.connect(process.env.MONGO_URI)
.then(()=>
{console.log("mongo db connected successfully..")

})
.catch((error)=>{
    console.log(`${error}`)
})

app.use('/employees',employeeRoutes)

app.listen(PORT,()=>{
    console.log('server started and running at'+PORT)
})