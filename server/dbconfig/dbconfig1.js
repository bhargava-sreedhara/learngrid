
import mongoose from 'mongoose';

const mongoDbURI = "mongodb://localhost:27017/mongoose-learn";

mongoose.connect(mongoDbURI)
.catch(err=>{
    console.log( "Unable to Connect..." );
});