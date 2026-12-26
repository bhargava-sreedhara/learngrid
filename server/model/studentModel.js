
import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
    name:
    {
        type: String,
        required: true
    },
    email:
    {
        type: String,
        required: true
    },
    phone:
    {
        type: String,
        required: true
    },
    address:
    {
        type: String,
        required: false
    }
})

export default mongoose.model( "students",studentSchema );