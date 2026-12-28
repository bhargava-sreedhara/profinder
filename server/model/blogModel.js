
import mongoose from 'mongoose';

const modelSchema = new mongoose.Schema({
    title:
    {
        type: String,
        required: true
    },
    content:
    {
        type: String,
        required: true
    },
    filename:
    {
        type: String,
        required: true
    },
    path:
    {
        type: String,
        required: true
    },
}, { 
  timestamps: true
});

export default mongoose.model( "Blog",modelSchema );