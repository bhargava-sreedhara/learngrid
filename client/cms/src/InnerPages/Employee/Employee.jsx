import { toast, ToastContainer } from "react-toastify";
import { useEffect, useState } from "react";
import 'react-toastify/dist/ReactToastify.css';
import { addEmployee,getEmployee, updateEmployee } from "../../services/employeeService.js";
import { NavLink, useNavigate, useParams } from "react-router-dom";

const Employee = () => {
    const [employee,setEmployee] = useState({
        empname: "", phone: ""
    });

    const { employeeId } = useParams();
    const navigate = useNavigate();

    useEffect(()=>{
        const loadEmployee = async ()=>
        {
            if( employeeId )
            {
                try
                {
                    const data = await getEmployee(employeeId);
                    if( data?.fetchError !== undefined || data?.cause !== undefined )
                    {
                        toast.error( "Unable to load employee to edit." );
                    }
                    else
                    {
                        setEmployee(data.entityFetched);
                    }
                }
                catch(error)
                {
                    toast.error("Failed to load employee to edit: " + error.message);
                }
            }
        }

        loadEmployee();
    },[]);

    const changeHandler = (event)=>
    {
        setEmployee( {...employee,[event.target.name]:event.target.value } );
    }

    const handleAddEmployee = async ()=>
    {
        try
        {
            const result = await addEmployee(employee);
            const successMsg = result?.message || "Employee added successfully!";
            notify(successMsg, result);
        }
        catch(err)
        {
            toast.error( "Could not add Employee : " + err.message );
        }

    }
    const addEmployeeData=(event)=>{
        event.preventDefault();

        handleAddEmployee();

        setEmployee({
               empname: "", phone: ""
        });
    }

    const handleUpdateEmployee = async() =>
    {
        try
        {
            const result = await updateEmployee(employeeId,employee);
            const successMsg = result?.message || "Employee updated successfully!";
            const isNotUpdated = result?.employeeNotUpdated;
            const updResult = result?.result;
            const cause = result?.cause;
            notifyUpd(successMsg,isNotUpdated,updResult,cause);
        }
        catch(err)
        {
            toast.error( "Could not update Employee : " + err.message );
        }
    }
    const updateEmployeeData=(event)=>
    {
        event.preventDefault();
        handleUpdateEmployee();
    }

  const notify = ( apiMessage,result )=>
  {
    if( result?.cause !== undefined || result?.empNotCreated !== undefined )
    {
        toast.error(apiMessage);
    }
    else
    {
        toast.success(apiMessage);
    }
  }
  const notifyUpd= ( apiMessage,isNotUpdated,result,cause )=>
  {
    if( (isNotUpdated !== undefined && isNotUpdated) || cause !== undefined )
    {
        toast.error(apiMessage, {
            onClose: (reason) => {
                navigate("/employees-list");
            },
            autoClose: 3000
        });
    }
    else if( result !== undefined )
    {
        if( result.changedRows !== undefined &&  ! result.changedRows )
        {
            if( result.affectedRows !== undefined && ! result.affectedRows )
            {
                toast.info("Employee not found, not updated.", {
                    onClose: (reason) => {
                        navigate("/employees-list");
                    },
                    autoClose: 3000
                });
            }
            else
            {
                toast.info("No Changes, Employee not updated.", {
                    onClose: (reason) => {
                        navigate("/employees-list");
                    },
                    autoClose: 3000
                });
            }
        }
        else
        {
            toast.success(apiMessage, {
                onClose: (reason) => {
                    navigate("/employees-list");
                },
                autoClose: 3000
            });
        }
    }
  }

  return (
    <>
        <main>
            <ToastContainer position='top-right' autoClose={3000} />

            <section>
                <nav className="bc-divider ms-4 mt-3" aria-label="breadcrumb">
                    <ol className="breadcrumb">
                        <li className="breadcrumb-item"><NavLink to="/employees-list">Employess List</NavLink></li>
                        <li className="breadcrumb-item active fwBold" aria-current="page">{ employeeId ? "Edit" : "Add"}&nbsp;Employee</li>
                    </ol>
                </nav>
            </section>

            <section>
                <div className="container">

                    <form onSubmit={employeeId ? updateEmployeeData : addEmployeeData}>

                        <div className="row mb-3">
                            <div className="col-md-4 mx-auto">
                            Name&nbsp;:&nbsp;<input value={employee.empname} className="form-control border border-3"
                            name="empname" onChange={changeHandler} />
                            </div>
                        </div>

                        <div className="row mb-3">
                            <div className="col-md-4 mx-auto">
                                Phone&nbsp;:&nbsp;
                                <input value={employee.phone}
                                className="form-control border border-3" name="phone"
                                onChange={changeHandler} />
                            </div>
                        </div>

                        <div className="row mb-3">
                            <div className="col-md-4 mx-auto">
                                <input type="submit" value={`${employeeId ? "Update" : "Add"} Employee`}  className="btn btn-primary" />
                            </div>
                        </div>

                    </form>

                </div>
            </section>

        </main>

    </>
  )
}

export default Employee