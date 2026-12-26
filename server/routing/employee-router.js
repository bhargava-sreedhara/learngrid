
import express from 'express';

import connection from '../dbconfig/mysqlconfig.js';

const employeeRouter = express.Router();

employeeRouter.route("/employeesCRUD")

.get( async (req,resp)=>{
    try
    {
        const query = 'SELECT employeeId,empname,phone FROM employees';
        connection.query(query, (error, entitiesList) => {
            if (error) {
                resp.send({ message: "Error fetching employee records.",fetchError: true,entitiesList: [] });
            }
            resp.send({ message: "Employees retrieved successfully.",entitiesList });
        });
    }
    catch(err)
    {
        resp.send( {message: "Error fetching Employees list.",cause: err.message} )
    }
})

.post( async (req,resp)=> {
    try
    {
        const { empname,phone } = req.body;
        const query = 'INSERT INTO employees (empname, phone) VALUES (?, ?)';
        connection.query( query, [empname, phone],(error,result)=>{
            if( error )
            {
                resp.send( {message: "Error creating Employee record.",empNotCreated: true} );
            }
            else
            {
                resp.send( {message: "Employee record created."} );
            }
        });
    }
    catch(err)
    {
        resp.send( {message: "Employee could not be added.",cause: err.message} );
    }
});

employeeRouter.route("/employeesCRUD/:employeeId")

.get( async (req,resp)=>{

    try
    {
        const { employeeId } = req.params;

        const query = 'select empname,phone from employees WHERE employeeId = ?';
            
        connection.query(query, [employeeId], (error, result) => {
            if (error) {
                return resp.send({ message: "Error loading Employee record.",fetchError: true });
            }
            resp.send({ message: "Employee record fetched.", entityFetched:result[0] });
        });
    }
    catch(err)
    {
        resp.send( {message: "Error fetching Employee.",cause: err.message} )
    }
})

.put( async (req,resp)=>{
    try
    {
        const { employeeId } = req.params;
        const { empname,phone } = req.body;

        const query = 'UPDATE employees SET empname = ?, phone = ? WHERE employeeId = ?';
            
        connection.query(query, [empname, phone, employeeId], (error, result) => {
            if (error) {
                resp.send({ message: "Error updating Employee record.",employeeNotUpdated: true });
            }
            resp.send({ message: "Employee record updated.",result });
        });
    }
    catch(err)
    {
        resp.send( {message: "Error updating Employee.",cause: err.message} )
    }
})

.delete( async (req,resp)=>{
    try
    {
        const { employeeId } = req.params;

        const query = 'DELETE FROM employees WHERE employeeId = ?';
        connection.query(query, [employeeId], (error, result) => {
            if (error) {
                resp.send({ message: "Error deleting employee.",delError: true });
            }
            resp.send({ message: "Employee record deleted successfully." });
        });
    }
    catch(err)
    {
        resp.send( {message: "Employee could not be deleted.",cause: err.message} );
    }
})

export default employeeRouter;