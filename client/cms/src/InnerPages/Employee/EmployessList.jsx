
import { useEffect, useState } from 'react';

import './Employee.css';
import { toast, ToastContainer } from 'react-toastify';
import { deleteEmployee, getEmployees } from '../../services/employeeService';
import { NavLink } from 'react-router-dom';

const EmployessList = () => {
  const [employees,setEmployees] = useState([]);
  const [ loading,setLoading ] = useState(true);

  useEffect(()=>{
    const fetchEmployeeList = async() => {
      try
      {
        const data = await getEmployees();
        if( data?.fetchError !== undefined || data?.cause !== undefined )
        {
          toast.error("Unable to Load Employees List.")
        }
        else
        {
          setEmployees(data?.entitiesList);
        }
      }
      catch( error )
      {      
        toast.error("Unable to Load Employees List: " + error.message)
      }
      finally
      {
        setLoading(false);
      }
    }

    fetchEmployeeList();

  },[]);

  const handleDelete = async (employeeId)=>
  {
    try {
      const data = await deleteEmployee(employeeId);
      if( data?.delError !== undefined || data?.cause !== undefined )
      {
        toast.error("Could not delete employee.");
      }
      else
      {
        toast.success("Employee deleted successfully!", {
            onClose: (reason) => {
                  setEmployees(prevEntities => prevEntities.filter(employee => employee.employeeId !== employeeId));
            },
            autoClose: 3000
        });
      }
    } catch (err) {
      toast.error("Could not delete employee.");
    }
  } 

  if( loading ) return <p className='mt-5 text-center'>Loading Employees List...</p>

  return (

    <>
        <main>
            <ToastContainer position='top-right' autoClose={3000} />

            <section>
                <nav className="bc-divider ms-4 mt-3" aria-label="breadcrumb">
                <ol className="breadcrumb">
                    <li className="breadcrumb-item"><NavLink to="/">Home</NavLink></li>
                    <li className="breadcrumb-item active fwBold" aria-current="page">Employee List</li>
                </ol>
                </nav>
            </section>

            <section>
                <div className="container mt-4 text-center">
                    <div className='text-end mb-2'>
                      <NavLink to="/add-employee" className="btn btn-primary">
                        Add Employee
                      </NavLink>
                   </div>
                    <div className="table-responsive">
                        <table className="table table-bordered table-striped">

                          <thead>
                            <tr>
                                <th>Name</th>
                                <th>Phone</th>
                                <th>Actions</th>
                            </tr>
                          </thead>

                          <tbody>

                            {
                              employees.map((employee,index)=>(
                                <tr key={index}>
                                  <td>{ employee.empname }</td>
                                  <td>{ employee.phone }</td>
                                  <td className='text-center'>

                                      <NavLink to={`/edit-employee/${employee.employeeId}`}>
                                          <i className="fa-solid fa-pencil" style={{"color":"darkblue"}}></i>
                                      </NavLink>&nbsp;

                                      <i onClick={()=>handleDelete(employee.employeeId)}
                                        className="fa-solid fa-trash" style={{"color": "red","cursor":"pointer"}}>
                                      </i>

                                  </td>
                                </tr>
                              ))
                            }

                          </tbody>

                        </table>
                    </div>
                </div>
            </section>

        </main>
    </>

  )
}

export default EmployessList