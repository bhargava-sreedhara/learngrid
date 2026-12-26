
import { useEffect, useState } from 'react';

import './Course.css';
import { toast, ToastContainer } from 'react-toastify';
import { deleteCourse, getCourses } from '../../services/courseService';
import { NavLink } from 'react-router-dom';

const CoursesList = () => {

  const [courses,setCourses] = useState([]);
  const [ loading,setLoading ] = useState(true);

  useEffect(()=>{
    const fetchCourseList = async() => {
      try
      {
        const data = await getCourses();
        setCourses(data);
      }
      catch( error )
      {      
        toast.error("Unable to Load Courses List: " + error.message)
      }
      finally
      {
        setLoading(false);
      }
    }

    fetchCourseList();

  },[]);

  const handleDelete = async (courseId)=>
  {
    try {
      await deleteCourse(courseId);

      // Optimistically update UI immediately without re-fetching from backend
      setCourses(prevEntities => prevEntities.filter(course => course._id !== courseId));
      toast.success("Course deleted successfully!");
    } catch (err) {
      toast.error("Failed to delete student.");
    }
  } 

  if( loading ) return <p className='mt-5 text-center'>Loading Courses List...</p>

  return (

    <>
        <main>
            <ToastContainer position='top-right' autoClose={3000} />

            <section>
                <nav className="bc-divider ms-4 mt-3" aria-label="breadcrumb">
                <ol className="breadcrumb">
                    <li className="breadcrumb-item"><NavLink to="/">Home</NavLink></li>
                    <li className="breadcrumb-item active fwBold" aria-current="page">Course List</li>
                </ol>
                </nav>
            </section>

            <section>
                <div className="container mt-4 text-center">
                    <div className='text-end mb-2'>
                      <NavLink to="/add-course" className="btn btn-primary">
                        Add Course
                      </NavLink>
                   </div>
                    <div className="table-responsive">
                        <table className="table table-bordered table-striped">

                          <thead>
                            <tr>
                                <th>Name</th>
                                <th>Is FullStack</th>
                                <th>Duration</th>
                                <th>Acronym</th>
                                <th>Actions</th>
                            </tr>
                          </thead>

                          <tbody>

                            {
                              courses.map((course)=>(
                                <tr key={course._id}>
                                  <td>{ course.name }</td>
                                  <td>{ course.isFullStack ? "Yes": "No" }</td>
                                  <td>{ course.duration }</td>
                                  <td>{ course.acronym }</td>
                                  <td className='text-center'>

                                      <NavLink to={`/edit-course/${course._id}`}>
                                          <i className="fa-solid fa-pencil" style={{"color":"darkblue"}}></i>
                                      </NavLink>&nbsp;

                                      <i onClick={()=>handleDelete(course._id)}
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

export default CoursesList;