const express = require("express");
const router = express.Router();

const Student = require("../models/Students");

// Add student
router.post("/add", async (req, res) => {
    try {
        const student = new Student(req.body);

        await student.save();

        res.status(201).json({
            message: "Student added successfully",
            student
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

module.exports = router;

//READ - get ALL Students
router.get("/all",async(req,res)=>{
    try{
        const student=await
        student.find();
        res.json(student);
    }
    catch(error){
        res.status(500).json({message:error.message});
    }
});


//update.update Student
router.put("/update/:id",async(req,res)=>{
    try{
        const student=await student.findbyIdAndUpadte(
            req.params.id,
            req.body,
            {new:true,runvalidators:true}
        );
        if (!student){
            returnres.status(404).json({message:"student not found"});
        }
        res.json({
            message:"student updated successfully",student
        });
    }
    
    catch(error){
        res.status(400).json({
            message:error.message
        });
    }
});

//DELETE-Delete Student
router.delete("/delete/:id",async(req,res)=>{
    try{
        const student=await Student.findByIdAndDelete(req.params.id);
        if (!student){
            res.status(404).json({
                message:"student NOT Found"
            });
        }

        res.json({
            message:"Student Deleted successfully"
        });
    }
    catch(error){
        res.status(400).json({
            message:error.message
        });
    }
});

module.exports=router;
