
import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema({
    name:
    {
        type: String,
        required: false
    },
    isFullStack:
    {
        type: Boolean,
        required: true,
    },
    duration:
    {
        type: String,
        required: true
    },
    acronym:
    {
        type: String,
        required: false
    }
});

export default mongoose.model( "courses",courseSchema );