
import express from 'express';
import User from '../model/userModel.js';
import bcrypt from 'bcrypt';

import jwt from 'jsonwebtoken';

const loginRouter = express.Router();

loginRouter.route("/login")
.post( async (req,resp)=>{
    try
    {
        const { email,password } = req.body;
        const userFetched = await User.findOne( {"email":email} ).select('name password');
        if( userFetched )
        {
            if( bcrypt.compareSync(password,userFetched.password) )
            {
                const payload = {
                    user : {
                        id: userFetched._id
                    }
                }                
                jwt.sign(payload,"JSONKEY@123!@",{ "expiresIn": "2h" },(err,token)=>
                {
                    if( err )
                    {
                        throw err;
                    }
                    else
                    {
                        resp.send( {userExists:true,token,userFetched: {"name": userFetched.name}} );
                    }
                });
            }
            else
            {
                resp.send( {passwordMismatch:true} )
            }
        }
        else
        {
            resp.send( {userNotFound:true} )
        }
    }
    catch(err)
    {
        resp.send( {message:"Error checking login.",cause: err.message} );
    }
});

export default loginRouter;
