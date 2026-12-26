
import express from 'express';

import Course from '../model/courseModel.js';

const courseRouter = express.Router();

courseRouter.route("/coursesCRUD")

.get( async (req,resp)=>{
    try
    {
        const coursesList = await Course.find();
        if( coursesList.length > 0 )
        {
            resp.send( {message: "Courses List.",coursesList} )
        }
        else
        {
            resp.send( {message: "No Courses Found.",coursesList} )
        }
    }
    catch(err)
    {
        resp.send( {message: "Error fetching Courses list.",cause: err.message} )
    }
})

.post( async (req,resp)=> {
    try
    {
        const newCourse = new Course( req.body )
        
        const courseCreated =  await newCourse.save();
        if( courseCreated._id )
        {
            resp.send( {message: "Course created successfully.",courseCreated: courseCreated} );
        }
        else
        {
            resp.send( {message: "Course document could not be created properly."} );
        }
    }
    catch(err)
    {
        resp.send( {message: "Course could not be added.",cause: err.message} );
    }
});

courseRouter.route("/coursesCRUD/:courseId")

.get( async (req,resp)=>{
    try
    {
        const { courseId } = req.params;
        const courseFetched = await Course.findOne( {"_id":courseId} );
        if( ! courseFetched )
        {
            resp.send( {message: "Course not found."} );
        }
        else
        {
            resp.send( {message: "Course fetched successfully.",courseFetched} )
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
        const { courseId } = req.params;
        const putResult = await Course.updateOne( {"_id":courseId},{$set:req.body} );
        if( putResult.modifiedCount > 0 )
        {
            resp.send( {message:"Course updated successfully."} );
        }
        else
        {
            if( putResult.matchedCount > 0 )
            {
                resp.send( {message: "No Changes, course not updated", putResult, "updated": false} )
            }
            else
            {
                resp.send( {message: "Course not found: Not Updated.", putResult} )
            }
        }
    }
    catch(err)
    {
        resp.send( {message: "Course not be updated.",cause: err.message} );
    }
})

.delete( async (req,resp)=>{
    try
    {
        const { courseId } = req.params;
        const delResult = await Course.deleteOne( {"_id":courseId} );
        if( delResult.deletedCount > 0 )
        {
            resp.send( {message:"Student deleted successfully."} );
        }
    }
    catch(err)
    {
        resp.send( {message: "Error deleting course.", cause: err.message} );
    }
})

export default courseRouter;