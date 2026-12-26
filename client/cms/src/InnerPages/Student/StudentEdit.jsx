
import { useEffect, useState } from 'react';
import innerPageStyles from '../innerStyles.module.css';

import { getStudent,updateStudent } from '../../services/studentService.js';

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { useNavigate, useParams } from 'react-router-dom';

const StudentEdit = () => {

    const { editStudentID } = useParams();
    const navigate = useNavigate();

    useEffect(()=>{
        const getStudentToEdit = async () =>
        {
            try
            {
                const data = await getStudent(editStudentID);
                setEditingStudent(data);
            }
            catch(err)
            {
                toast.error("Failed to load student to edit.");
            }
            finally
            {
                setLoading(false);
            }
        };

        getStudentToEdit();
    }, []);

  const [editingStudent,setEditingStudent] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  });
  const [loading, setLoading] = useState(true);

  const changeStudentData = (event) => {
    setEditingStudent({...editingStudent,[event.target.name]:event.target.value});
  }

  const handleUpdateStudent = async () => {
      try {
        const result = await updateStudent(editingStudent._id,editingStudent);
        const successMsg = result?.message || "Student updated successfully!";
        const isUpdated = result?.updated;
        notify(successMsg,isUpdated);
      } catch (err) {
            toast.error("Student could not be updated.");
      }
  };

  const updateStudentData = (event) => {
    event.preventDefault();

    handleUpdateStudent();
  }

  const notify= ( apiMessage,isUpdated )=>{
    if( isUpdated !== undefined && ! isUpdated )
    {
        toast.info(apiMessage, {
            onClose: (reason) => {
                navigate("/editStudent");
            },
            autoClose: 3000
        });
    }
    else
    {
        toast(apiMessage, {
            onClose: (reason) => {
                navigate("/editStudent");
            },
            autoClose: 3000
        });
    }
  }

  if (loading) return <p>Loading Student to Edit...</p>;

  return (
    <main>
      <ToastContainer position="top-right" autoClose={3000} />
      <section className={innerPageStyles.bread}>
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <h1>Update Student</h1>
            </div>
          </div>
        </div>
      </section>

      <section className='py-5'>
        <div className="container">
          <div className="row">
            <div className="col-md-4 mx-auto">

            <div className={innerPageStyles.add_student_carrier}>
              <form onSubmit={updateStudentData}>
                  <div className='mb-4'>
                    <input type="text" name="name" value={editingStudent.name} onChange={changeStudentData} placeholder='Student Name' className='form-control' />
                  </div>
                  <div className='mb-4'>
                    <input type="email" name="email" value={editingStudent.email} onChange={changeStudentData} placeholder='Student Email' className='form-control' />
                  </div>
                  <div className='mb-4'>
                    <input type="text" name="phone" value={editingStudent.phone} onChange={changeStudentData} placeholder='Student Phone' className='form-control' />
                  </div>
                  <div className='mb-4'>
                    <input type="text" name="address" value={editingStudent.address} onChange={changeStudentData} placeholder='Student Address' className='form-control' />
                  </div>
                  <div className='mb-2 text-center'>
                    <input type="submit" value='Update Student' className='btn btn-primary' />
                  </div>
              </form>
            </div>

            </div>
          </div>
        </div>
      </section>

    </main>
  )
}

export default StudentEdit