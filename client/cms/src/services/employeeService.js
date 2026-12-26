
import axios from "axios";

const API_BASE_URL = "http://localhost:9001";
const apiUrl = API_BASE_URL + "/employeesCRUD";

export const getEmployees = async () =>{
    try
    {
        const response = await axios.get(apiUrl);
        return response.data;
    }
    catch( error )
    {
        throw error;
    }
};

export const addEmployee = async(employeeData) => {
    try
    {
        const response = await axios.post(apiUrl,employeeData);
        return response.data;
    }
    catch(error)
    {
        throw error;
    }
};

export const getEmployee = async (employeeId) =>
{
    try
    {
        const response = await axios.get(apiUrl+`/${employeeId}`);
        return response.data;
    }
    catch(error)
    {
        throw error;
    }
};

export const updateEmployee = async ( employeeId,employeeData ) =>
{
    try
    {
        const response = await axios.put(apiUrl+`/${employeeId}`,employeeData);
        return response.data;
    }
    catch(error)
    {
        throw error;
    }
}

export const deleteEmployee = async(employeeId)=>{
    try
    {
        const response = await axios.delete(apiUrl+`/${employeeId}`);
        return response.data;
    }
    catch(error)
    {
        throw error;
    }
} 