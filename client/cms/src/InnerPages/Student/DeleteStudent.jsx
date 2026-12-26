
import { useState, useEffect } from 'react';
import { getStudents,deleteStudent } from '../../services/studentService';

import innerPageStyles from '../innerStyles.module.css';

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const DeleteStudent = () =>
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


  const handleDelete = async (studentId) => {
    try {
      await deleteStudent(studentId);

      // Optimistically update UI immediately without re-fetching from backend
      setStudents(prevStudents => prevStudents.filter(student => student._id !== studentId));
      toast.success("Student deleted successfully!");
      
    } catch (err) {
      toast.error("Failed to delete student.");
    }
  };

  if (loading) return <p className='mt-5 text-center'>Loading students...</p>;

  return (
    <main>
      <ToastContainer position="top-right" autoClose={3000} />
      <section className={innerPageStyles.bread}>
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <h1>Delete Student</h1>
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
                      <th scope="col" className='text-center'>Delete</th>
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
                              <td className='text-center'><i onClick={()=>handleDelete(student._id)} className="fa-solid fa-trash" style={{"color": "red","cursor":"pointer"}}></i></td>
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

export default DeleteStudent;