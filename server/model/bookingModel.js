
import mongoose from 'mongoose';

const modelSchema = new mongoose.Schema({
    serviceid:
    {
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Service',
        required: true
    },
    subserviceid:
    {
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'SubService',
        required: true
    },
    serviceproviderid:
    {
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'ServiceProvider',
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
        required: true
    },
    subject:
    {
        type: String,
        required: true
    },
    message:
    {
        type: String,
        required: true
    }
}, { 
  timestamps: true
});

export default mongoose.model( "ServiceBooking",modelSchema );