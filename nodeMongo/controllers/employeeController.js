const Employee = require("../models/Employee")

const createEmployee=async(req,res)=>{
    try{
        const {name,email,phone,city}=req.body
        const employee=new Employee({name,email,phone,city})
        await employee.save()
        res.status(201).json(employee)
    }
    catch(error)
    {
        console.log("there is an error: ",error)
        res.status(500).json({message:"Server error"})
    }
}

const getEmployee=async(req,res)=>
{
    try 
    {
        const employees=await Employee.find()
        res.status(200).json(employees)
    }
     catch(error)
    {
        console.log("there is an error: ",error)
        res.status(500).json({message:"Server error"})
    }

}


const updateEmp=async(req,res)=>
{
    try 
    {
        // Extract fields to update from the request body
        const updateData = req.body 
        // Find employee by ID and update. 
        // { new: true } option returns the updated document.
        const updatedEmployee=await Employee.findByIdAndUpdate(
            req.params.id, 
            updateData, 
            { new: true, runValidators: true } // Options:
                                      // new: true => returns the updated document
                                      // runValidators: true => applies schema validators during update
        )

        // Handle case where no employee is found
        if (!updatedEmployee) {
            return res.status(404).json({ message: "Employee not found" })
        }

       
        res.status(200).json(updatedEmployee)
    }
    catch(error)
    {
        
        console.log("there is an error updating the employee: ",error)
        res.status(500).json({message:"Server error"})
    }
}
const delEmp= async(req,res)=>{
    try 
    {
      const  emp=await Employee.findByIdAndDelete(req.params.id)
      res.status(200).json(emp);
    }
    catch(error)
    {
        console.log(error)
        res.status(500).json({message:"error ,delete not perforned"})
    }
}
module.exports={createEmployee,getEmployee,updateEmp,delEmp}