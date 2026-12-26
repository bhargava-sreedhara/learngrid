
import axios from 'axios';

const API_BASE_URL = 'http://localhost:9001';
const apiUrl = API_BASE_URL+ "/studentCRUD";

export const addStudent = async (studentData) => {
  try
  {
    const response = await axios.post(apiUrl, studentData);
    return response.data;
  }
  catch( error )
  {
    throw error;
  }
};

export const getStudents = async () =>{
    try
    {
        const response = await axios.get(apiUrl)
        return response.data.allStudents;
    }
    catch( error )
    {
        throw error;
    }
}

export const deleteStudent = async (studentID) => {
  try
  {
    const response = await axios.delete(apiUrl+`/${studentID}`);
    return response.data;
  }
  catch( error )
  {
    throw error;
  }
};

export const getStudent = async(studentID) =>{
  try
  {
    const response = await axios.get(apiUrl+`/${studentID}`)
    return response.data.studentFetched;
  }
  catch( error )
  {
      throw error;
  }
} 

export const updateStudent = async(studentID,studentData) => {
  try
  {
    const response = await axios.put(apiUrl+`/${studentID}`,studentData);
    return response.data;
  }
  catch( error )
  {
    throw error;
  }
}