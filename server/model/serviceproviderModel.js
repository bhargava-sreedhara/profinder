
import mongoose from 'mongoose';

const modelSchema = new mongoose.Schema({
    serviceid:
    {
        type: String,
        required: true
    },
    subserviceid:
    {
        type: String,
        required: true
    },
    name:
    {
        type: String,
        required: true
    },
    businessname:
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
        required: true
    },
    address:
    {
        type: String,
        required: true
    }
}, { 
  timestamps: true
});

export default mongoose.model( "ServiceProvider",modelSchema );