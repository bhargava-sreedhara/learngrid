
import axios from "axios";

const API_BASE_URL = "http://localhost:9001";
const apiUrl = API_BASE_URL + "/coursesCRUD";

export const getCourses = async () =>{
    try
    {
        const response = await axios.get(apiUrl);
        return response.data.coursesList;
    }
    catch( error )
    {
        throw error;
    }
};

export const addCourse = async(courseData) => {
    try
    {
        const response = await axios.post(apiUrl,courseData);
        return response.data;
    }
    catch(error)
    {
        throw error;
    }
};

export const getCourse = async (courseId) =>
{
    try
    {
        const response = await axios.get(apiUrl+`/${courseId}`);
        return response.data.courseFetched;
    }
    catch(error)
    {
        throw error;
    }
};

export const updateCourse = async ( courseId,courseData ) =>
{
    try
    {
        const response = await axios.put(apiUrl+`/${courseId}`,courseData);
        return response.data;
    }
    catch(error)
    {
        throw error;
    }
}

export const deleteCourse = async(courseId)=>{
    try
    {
        const response = await axios.delete(apiUrl+`/${courseId}`);
        return response.data;
    }
    catch(error)
    {
        throw error;
    }
} 