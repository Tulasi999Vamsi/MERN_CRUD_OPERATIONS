const express=require("express")
const router=express.Router()

const employeeController=require("../controllers/employeeController")
const Employee=require("../models/Employee")



router.post('/add-emp',employeeController.createEmployee)
router.get('/get-emp',employeeController.getEmployee)
router.put('/update-emp/:id',employeeController.updateEmp)
router.delete('/del-emp/:id',employeeController.delEmp)

module.exports=router