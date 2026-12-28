
import express from 'express';
import Offer from '../model/offerModel.js';

const offerRouter = express.Router();

offerRouter.route("/offer")

.get(async (req,resp)=>{
    try
    {
        const entitiesList = await Offer.find();
        if( entitiesList.length > 0 )
        {
            resp.send( {message: "Offers List.",entitiesList} );
        }
        else
        {
            resp.send( {message: "No Offers found.",entitiesList} );
        }
    }
    catch(err)
    {
        throw err;
    }
})

.post( async (req, resp) => {
    try
    {
        const newEntity = new Offer( req.body );
        const entityCreated = await newEntity.save();
        if( entityCreated._id )
        {
            resp.send( {message: "Offer created successfully.",entityCreated} );
        }
        else
        {
            resp.send( {message: "Offer document could not be created properly."} );
        }
    }
    catch(err)
    {
        resp.send( {message: "Error saving offer.",cause: err.message} );
    }

});

offerRouter.route("/offer/:entityid")

.get(async (req,resp)=>{
    try
    {
        const { entityid } = req.params;
        const entityFetched = await Offer.findOne( {"_id":entityid} );
        if( ! entityFetched )
        {
            resp.send( {message: "Offer not found.",entityNotFound: true} );
        }
        else
        {
            resp.send( {message: "Offer fetch successful.",entityFetched} );
        }
    }
    catch(err)
    {
        resp.send( {message: "Error fetching offer.",cause: err.message} );
    }
})

.put(async (req,resp)=>{
    try
    {
        const { entityid } = req.params;
        const putResult = await Offer.updateOne( {"_id":entityid},{$set:req.body} );
        if( putResult.modifiedCount > 0 )
        {
            resp.send( {message:"Offer updated successfully."} );
        }
        else
        {
            if( putResult.matchedCount > 0 )
            {
                resp.send( {message: "No Changes, offer not updated", putResult, "updated": false} )
            }
            else
            {
                resp.send( {message: "Offer not found: Not Updated.", putResult} )
            }
        }
    }
    catch(err)
    {
        resp.send( {message: "Error updating offer.",cause: err.message} );
    }
})

.delete( async (req,resp)=>{
    try
    {
        const { entityid } = req.params;
        const delResult = await Offer.deleteOne( {"_id": entityid} );
        if( delResult.deletedCount > 0 )
        {
            resp.send( {message: "Deleted offer Successfully.",deletedSuccess: true} );
        }
    }
    catch
    {
        resp.send( {message: "Error deleting offer.",cause: err.message} );
    }
});

export default offerRouter;
