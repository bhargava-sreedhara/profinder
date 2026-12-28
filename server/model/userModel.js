
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    usertype:
    {
        type: String,
        required: true
    },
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
        required: false
    },
    address:
    {
        type: String,
        required: false
    },
    password:
    {
        type: String,
        required: false
    }
}, { 
  timestamps: true
});

export default mongoose.model( "users",userSchema );
