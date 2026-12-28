
import mongoose from 'mongoose';

const subServiceSchema = new mongoose.Schema({
    serviceid:
    {
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Service',
        required: true
    },
    name:
    {
        type: String,
        required: true
    },
    description:
    {
        type: String,
        required: true
    }
}, { 
  timestamps: true
});

export default mongoose.model( "SubService",subServiceSchema );