
import mongoose from 'mongoose';

const empsSchema = new mongoose.Schema({
    name:
    {
        type: String,
        required: true
    },
    salary:
    {
        type: Number,
        required: true
    },
});

export default mongoose.model( "employees",empsSchema );