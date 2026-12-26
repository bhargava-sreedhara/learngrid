
import express from 'express';

import Student from '../model/studentModel.js';

const studentRouter = express.Router();

studentRouter.route("/studentCRUD")

.post( async (req,resp)=>{
    try
    {
        const newStudent = new Student( req.body );   
        const studentCreated = await newStudent.save();

        if( studentCreated._id )
        {
            resp.send( {message:"Student added successfully.",studentCreated:studentCreated} )
        }
        else
        {
            resp.send( {message: "Student document could not be created properly."} )
        }
    }
    catch(err)
    {
        resp.send( {message: "Student not added.",cause: err.message} );
    }
})

.get( async (req,resp) =>{
    try
    {
        const allStudents = await Student.find();
        if( allStudents.length > 0 )
        {
            resp.send( {message:"Students list.",allStudents} )
        }
        else
        {
            resp.send({message: "No Data Found.",allStudents})
        }
    }
    catch(err)
    {
        resp.send( {message: "Error fetching Students list.",cause: err.message} )
    }
});

studentRouter.route("/studentCRUD/:sid")

.get( async (req,resp)=>{
    try
    {
        const { sid } = req.params;
        const studentFetched = await Student.findOne( {"_id":sid} )
        if( ! studentFetched )
        {
            resp.send( {message: "Student not found."} );
        }
        else
        {
            resp.send( {message: "Student fetched successfully.",studentFetched} )
        }
    }
    catch(err)
    {
        resp.send( {message: "Error fetching student.",cause: err.message} );
    }
})

.put( async (req,resp)=>{
    try
    {
        const { sid } = req.params;
        const putResult = await Student.updateOne( {"_id":sid},{$set:req.body} );
        if( putResult.modifiedCount > 0 )
        {
            resp.send( {message:"Student updated successfully."} );
        }
        else
        {
            if( putResult.matchedCount > 0 )
            {
                resp.send( {message: "No Changes, student not updated", putResult, "updated": false} )
            }
            else
            {
                resp.send( {message: "Student not found.", putResult} )
            }
        }
    }
    catch(err)
    {
        resp.send( {message: "Error updating student.",cause: err.message} );
    }
})

.delete( async (req,resp)=>{
    try
    {
        const { sid } = req.params;
        const delResult = await Student.deleteOne( {"_id": sid} );
        if( delResult.deletedCount > 0 )
        {
            resp.send( {message:"Student deleted successfully."} );
        }
    }
    catch( err )
    {
        resp.send( {message: "Error deleting student.", cause: err.message} );
    }
});

export default studentRouter;
