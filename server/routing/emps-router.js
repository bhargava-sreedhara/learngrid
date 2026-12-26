
import express from 'express';

import Employee from '../model/empsModel.js';

const empsRouter = express.Router();

empsRouter.route("/empsAggregations")

.get( async (req,resp)=>{
    try
    {
        const employeesList = await Employee.aggregate([
            {
                $group:{
                    _id: null,
                    maxsalary:{
                        $avg: "$salary"
                    }
                }
            }
        ]);
        if( employeesList.length > 0 )
        {
            resp.send( {message: "Employees List.",employeesList} )
        }
        else
        {
            resp.send( {message: "No Employees Found.",employeesList} )
        }
    }
    catch(err)
    {
        resp.send( {message: "Error fetching Employees list.",cause: err.message} )
    }
})


export default empsRouter;