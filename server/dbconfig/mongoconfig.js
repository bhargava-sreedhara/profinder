
import mongoose from 'mongoose';
import dotenv from 'dotenv';

const environment = process.env.NODE_ENV || 'development';
dotenv.config({ path: `.env.${environment}` });

const mongoDbURI = process.env.MONGODB_URI;

mongoose.connect(mongoDbURI)
.catch(err=>{
    console.log( "Unable to connect to DB: " + err.message );
});
