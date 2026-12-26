
import express from 'express';
import cors from 'cors';

import './dbconfig/dbconfig.js';
import 'dotenv/config';

import mongoose from "mongoose";

import studentRouting from  './routing/student-router.js';
import courseRouting from './routing/course-router.js';
import employeeRouter from './routing/employee-router.js';

const modelsServe = express();

modelsServe.use(cors());
modelsServe.use(express.json());
modelsServe.use("/",studentRouting);
modelsServe.use("/",courseRouting);
modelsServe.use("/",employeeRouter);

// Wait for Mongoose to establish a successful connection
mongoose.connection.once('open', () => {
    console.log("Connected to MongoDB successfully!");
    
    const cmsPort = process.env.PORT || 9001;
    modelsServe.listen(cmsPort, () => {
        console.log( `CMS Server On at port ${cmsPort}...` );
    });
});

// Handle database connection errors
mongoose.connection.on('error', (err) => {
    console.error("MongoDB connection error:", err);
});
