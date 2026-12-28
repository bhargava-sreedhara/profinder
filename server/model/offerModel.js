
import mongoose from 'mongoose';

const modelSchema = new mongoose.Schema({
    title:
    {
        type: String,
        required: true
    },
    detail:
    {
        type: String,
        required: true
    }
}, { 
  timestamps: true
});

export default mongoose.model( "Offer",modelSchema );