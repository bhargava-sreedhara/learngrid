
import mongoose from 'mongoose';
import 'dotenv/config';

const mongoDbURI = process.env.MONGODB_URI;

mongoose.connect(mongoDbURI)
.catch(err=>{
    console.log( "Unable to Connect..." );
});