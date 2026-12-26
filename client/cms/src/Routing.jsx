
import { Route, Routes } from "react-router-dom";

import Home from "./Home";

import AddStudent from "./InnerPages/Student/AddStudent";
import EditStudent from "./InnerPages/Student/EditStudent";
import DeleteStudent from "./InnerPages/Student/DeleteStudent";
import StudentData from "./InnerPages/Student/StudentData";
import StudentEdit from "./InnerPages/Student/StudentEdit";

import CoursesList from "./InnerPages/Course/CoursesList";
import AddCourse from "./InnerPages/Course/AddCourse";
import EmployessList from "./InnerPages/Employee/EmployessList";
import Employee from "./InnerPages/Employee/Employee";

const Routing = () => {
  return (
    <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/employees-list" element={<EmployessList />} />
        <Route path="/add-employee" element={<Employee />} />
        <Route path="/edit-employee/:employeeId" element={<Employee />} />

        <Route path="/courses-list" element={<CoursesList />} />
        <Route path="/add-course" element={<AddCourse />} />
        <Route path="/edit-course/:courseId" element={<AddCourse />} />

        <Route path="/studentlist" element={<StudentData />} />
        <Route path="/addStudent" element={<AddStudent />} />
        <Route path="/editStudent" element={<EditStudent />} />
        <Route path="/studentEdit/:editStudentID" element={<StudentEdit />} />
        <Route path="/deleteStudent" element={<DeleteStudent />} />
    </Routes>
  )
}

export default Routing