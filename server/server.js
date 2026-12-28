
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

import './dbconfig/mongoconfig.js';
import 'dotenv/config';

import loginRouter from './router/loginRouter.js';
import servicesRouter from './router/serviceRouter.js';
import subservicesRouter from './router/subserviceRouter.js';
import serviceProviderRouter from './router/serviceprovRouter.js';
import offerRouter from './router/OfferRouter.js';
import servBookingRouter from './router/ServBookingRouter.js';
import blogRouter from './router/blogRouter.js';
import userRouter from './router/userRouter.js';

const profinder = express();

profinder.use(cors());
profinder.use( express.json() );
profinder.use( express.static("public") );

profinder.use( "/",loginRouter );
profinder.use( "/",servicesRouter );
profinder.use( "/",subservicesRouter );
profinder.use( "/",serviceProviderRouter );
profinder.use( "/",offerRouter );
profinder.use( "/",servBookingRouter );
profinder.use( "/",blogRouter );
profinder.use( "/",userRouter );

mongoose.connection.once('open',()=>{
    console.log("Connected to MongoDB successfully!");

    const finderport = process.env.PORT || 9004;
    profinder.listen(finderport, () => {
        console.log( `ProFinder Server On at port ${finderport}...` );
    });
});
