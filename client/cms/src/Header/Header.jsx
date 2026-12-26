
import './Header.css';
import logo from '../assets/cms_logo.png';

import {NavLink} from 'react-router-dom';

const Header = () => {
  return (
    <>
    <header>
        <nav className="navbar navbar-expand-lg p-0">

            <div className="container">

                <NavLink className="navbar-brand" to="/">
                    <img src={logo} alt="LearnGrid" />
                </NavLink>
               
                <div className="menusCarrierFlex">

                    <div className="dropdown me-2">
                        <button className="btn dropdown-toggle btnMenu"
                            type="button" data-bs-toggle="dropdown" aria-expanded="false">
                            Course CRUD
                        </button>
                        <ul className="dropdown-menu">
                            <li className="nav-item mb-1">
                                <NavLink className="nav-link" to="/courses-list">Courses List</NavLink>
                            </li>
                        </ul>
                    </div>

                    <div className="dropdown me-2">
                        <button className="btn dropdown-toggle btnMenu"
                            type="button" data-bs-toggle="dropdown" aria-expanded="false">
                            Student CRUD
                        </button>
                        <ul className="dropdown-menu">
                            <li className="nav-item mb-1">
                                <NavLink className="nav-link" to="/studentlist">Students List</NavLink>
                            </li>
                            <li className="nav-item mb-1">
                                <NavLink className="nav-link" to="/addStudent">Add Student</NavLink>
                            </li>
                            <li className="nav-item mb-1">
                                <NavLink className="nav-link" to="/deleteStudent">Delete Student</NavLink>
                            </li>
                            <li className="nav-item mb-1">
                                <NavLink className="nav-link" to="/editStudent">Edit Student</NavLink>
                            </li>
                        </ul>
                    </div>

                    <div className="dropdown me-2">
                        <button className="btn dropdown-toggle btnMenu"
                            type="button" data-bs-toggle="dropdown" aria-expanded="false">
                            Employee CRUD
                        </button>
                        <ul className="dropdown-menu">
                            <li className="nav-item mb-1">
                                <NavLink className="nav-link" to="/employees-list">Employees List</NavLink>
                            </li>
                        </ul>
                    </div>


                </div>

            </div>
        </nav>        
    </header>
    </>
  )
}

export default Header;