
import express from 'express';
import bcrypt from 'bcrypt';

import User from '../model/userModel.js';

const userRouter = express.Router();

userRouter.route("/user")

.post(async(req,resp)=>{
    try
    {
        const { usertype, name, email, password, phone, address } = req.body;

        const existingUser = await User.findOne({ "email": email }).lean();
        if( existingUser )
        {
            resp.send( {message: "Admin by Email already Exists."} );
            return;
        }

        const newUser = new User({
            usertype:usertype,
            name: name,
            email: email,
            password: bcrypt.hashSync( password,10 ),
            phone: phone,
            address: address
        });
        const userCreated = await newUser.save();
        if( userCreated._id )
        {
            resp.send( {message: "User created successfully",userCreated} );
        }
        else
        {
            resp.send( {message: "User document could not be created properly"} );
        }
    }
    catch(err)
    {
        resp.send( {message: "Error saving user.",cause: err.message} );
    }
});

export default userRouter;