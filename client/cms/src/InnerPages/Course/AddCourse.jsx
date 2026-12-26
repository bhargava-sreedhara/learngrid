
import { toast, ToastContainer } from "react-toastify";
import StyledCheckbox from "../../cutom-components/StyledCheckbox";
import StyledDropdown from "../../cutom-components/StyledDropdown";
import { useEffect, useState } from "react";
import 'react-toastify/dist/ReactToastify.css';
import { addCourse,getCourse, updateCourse } from "../../services/courseService.js";
import { NavLink, useNavigate, useParams } from "react-router-dom";

const AddCourse = () => {

    const optionObjectsArr = [ {value: "1 Month",label:"1 Month"},
        {value: "3 Months",label:"3 Months"},{value: "6 Months",label:"6 Months"} ];

    const [course,setCourse] = useState({
        name: "", isFullStack: false, duration: "", acronym: ""
    });

    const { courseId } = useParams();
    const navigate = useNavigate();
    useEffect(()=>{
        const loadCourse = async ()=>
        {
            if( courseId )
            {
                try
                {
                    const data = await getCourse(courseId);
                    setCourse(data);
                }
                catch(error)
                {
                    toast.error("Failed to load course to edit: " + error.message);
                }
            }
        }

        loadCourse();
    },[]);

    const changeHandler = (event)=>
    {
        setCourse( {...course,[event.target.name]:event.target.value } );
    }
    const checkBoxHandler = (event)=>
    {
        setCourse( {...course,[event.target.name]:event.target.checked } );
    }

    const handleAddCourse = async ()=>
    {
        try
        {
            const result = await addCourse(course);
            const successMsg = result?.message || "Course added successfully!";
            notify(successMsg, result.courseCreated);
        }
        catch(err)
        {
            toast.error( "Could not add Course : " + err.message );
        }

    }
    const addCourseData=(event)=>{
        event.preventDefault();

        handleAddCourse();

        setCourse({
            name: "", isFullStack: false, duration: "", acronym: ""
        });
    }

    const handleUpdateCourse = async() =>
    {
        try
        {
            const result = await updateCourse(courseId,course);
            const successMsg = result?.message || "Course updated successfully!";
            const isUpdated = result?.updated;
            notifyUpd(successMsg,isUpdated,result?.putResult);
        }
        catch(err)
        {
            toast.error( "Could not update Course : " + err.message );
        }
    }
    const updateCourseData=(event)=>
    {
        event.preventDefault();
        handleUpdateCourse();
    }

  const notify = ( apiMessage,courseCreated )=>
  {
    if( courseCreated )
    {
        toast.success(apiMessage);
    }
    else
    {
        toast(apiMessage);
    }
  }
  const notifyUpd= ( apiMessage,isUpdated,putResult )=>
  {
    if( isUpdated !== undefined && ! isUpdated )
    {
        toast.info(apiMessage, {
            onClose: (reason)=>{
                navigate("/courses-list");
            },
            autoClose: 3000
        });
    }
    else if ( putResult )
    {
        toast.error(apiMessage, {
            onClose: (reason) => {
                navigate("/courses-list");
            },
            autoClose: 3000
        });
    }
    else
    {
        toast.success(apiMessage, {
            onClose: (reason) => {
                navigate("/courses-list");
            },
            autoClose: 3000
        });
    }
  }

  return (
    <>
        <main>
            <ToastContainer position='top-right' autoClose={3000} />

            <section>
                <nav className="bc-divider ms-4 mt-3" aria-label="breadcrumb">
                    <ol className="breadcrumb">
                        <li className="breadcrumb-item"><NavLink to="/courses-list">Courses List</NavLink></li>
                        <li className="breadcrumb-item active fwBold" aria-current="page">{ courseId ? "Edit" : "Add"}&nbsp;Course</li>
                    </ol>
                </nav>
            </section>

            <section>
                <div className="container">

                    <form onSubmit={courseId ? updateCourseData : addCourseData}>

                        <div className="row mb-3">
                            <div className="col-md-4 mx-auto">
                            Name&nbsp;:&nbsp;<input value={course.name} className="form-control border border-3"
                            name="name" onChange={changeHandler} />
                            </div>
                        </div>

                        <div className="row mb-3">
                            <div className="col-md-4 mx-auto">
                            <StyledCheckbox isInline={false} label="Is Full Stack"
                            name="isFullStack" value={course.isFullStack} changeHandler={checkBoxHandler} />
                            </div>
                        </div>

                        <div className="row mb-3">
                            <div className="col-md-4 mx-auto">
                                <StyledDropdown dropdownLabel="A Duration" optionObjectsArr={optionObjectsArr}
                                name="duration" value={course.duration} changeHandler={changeHandler} />
                            </div>
                        </div>

                        <div className="row mb-3">
                            <div className="col-md-4 mx-auto">
                                Acronym&nbsp;:&nbsp;<input value={course.acronym}
                                className="form-control border border-3" name="acronym"
                                onChange={changeHandler} />
                            </div>
                        </div>

                        <div className="row mb-3">
                            <div className="col-md-4 mx-auto">
                                <input type="submit" value={`${courseId ? "Update" : "Add"} Course`}  className="btn btn-primary" />
                            </div>
                        </div>

                    </form>

                </div>
            </section>

        </main>

    </>
  )
}

export default AddCourse;