
import { useState } from 'react';
import innerPageStyles from '../innerStyles.module.css';

import { addStudent } from '../../services/studentService';

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const AddStudent = () => {

  const [data,setData] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  });

  const changeHandler = (event) => {
    setData({...data,[event.target.name]:event.target.value});
  }

  const handleAddStudent = async () => {
      try {
        const result = await addStudent(data);
        const successMsg = result?.message || "Student added successfully!";
        notify(successMsg);
      } catch (err) {
        toast.error("Failed to add student.");
      }
  };

  const addStudentData = (event) => {
    event.preventDefault();

    handleAddStudent();

    setData({
      name: "",email: "",
      phone: "",
      address: ""
    });
  }

  const notify= ( apiMessage )=>{
    toast(apiMessage);
  }

  return (
    <main>
      <ToastContainer position="top-right" autoClose={3000} />
      <section className={innerPageStyles.bread}>
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <h1>Add Student</h1>
            </div>
          </div>
        </div>
      </section>

      <section className='py-5'>
        <div className="container">
          <div className="row">
            <div className="col-md-4 mx-auto">

            <div className={innerPageStyles.add_student_carrier}>
              <form onSubmit={addStudentData}>
                  <div className='mb-4'>
                    <input type="text" name="name" value={data.name} onChange={changeHandler} placeholder='Student Name' className='form-control' />
                  </div>
                  <div className='mb-4'>
                    <input type="email" name="email" value={data.email} onChange={changeHandler} placeholder='Student Email' className='form-control' />
                  </div>
                  <div className='mb-4'>
                    <input type="text" name="phone" value={data.phone} onChange={changeHandler} placeholder='Student Phone' className='form-control' />
                  </div>
                  <div className='mb-4'>
                    <input type="text" name="address" value={data.address} onChange={changeHandler} placeholder='Student Address' className='form-control' />
                  </div>
                  <div className='mb-2 text-center'>
                    <input type="submit" value='Add Student' className='btn btn-primary' />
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

export default AddStudent