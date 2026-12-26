
import { useState, useEffect } from 'react';
import { getStudents } from '../../services/studentService';

import innerPageStyles from '../innerStyles.module.css';

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { NavLink } from 'react-router-dom';

const EditStudent = () =>
{
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const data = await getStudents();
        setStudents(data);
      } catch (err) {
        toast.error("Failed to load students.");
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);


  if (loading) return <p>Loading students...</p>;

  return (
    <main>
      <ToastContainer position="top-right" autoClose={3000} />
      <section className={innerPageStyles.bread}>
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <h1>Edit Student</h1>
            </div>
          </div>
        </div>
      </section>

      <section className='py-5'>
        <div className="container">
          <div className="row">
            <div className="col-md-12">

              <div className="table-responsive">
                <table className="table table-bordered table-striped">
                  <thead>
                    <tr>
                      <th scope="col" className='text-center'>Edit</th>
                      <th scope="col">Name</th>
                      <th scope="col">Email</th>
                      <th scope="col">Phone</th>
                      <th scope="col">Address</th>
                    </tr>
                  </thead>
                  <tbody>

                    {
                      students.map((student) => (
                            <tr key={student._id}>
                              <td className='text-center'>

                                <NavLink to={`/studentEdit/${student._id}`}>
                                    <i className="fa-solid fa-pencil" style={{"color":"darkblue"}}></i>
                                </NavLink>

                              </td>
                              <td>{student.name}</td>
                              <td>{student.email}</td>
                              <td>{student.phone}</td>
                              <td>{student.address}</td>
                            </tr>
                      ))
                    }

                  </tbody>
                </table>
              </div>

            </div>
          </div>
        </div>
      </section>

    </main>
  )

}

export default EditStudent;