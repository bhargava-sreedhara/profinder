
import express from 'express';
import SubService from '../model/subServiceModel.js';
import ServiceProvider from '../model/serviceproviderModel.js';

const subservicesRouter = express.Router();

subservicesRouter.route("/subservices/dropdown/:serviceid")

.get(async (req,resp)=>{
    try
    {
        const { serviceid } = req.params;
        const entitiesList = await SubService.find({"serviceid":serviceid}).select('_id name').lean();
        if( entitiesList.length > 0 )
        {
            resp.send( {message: "Sub Services List.",entitiesList} );
        }
        else
        {
            resp.send( {message: "No Sub Services found.",entitiesList} );
        }
    }
    catch(err)
    {
        throw err;
    }
});

subservicesRouter.route("/subservice")

.get(async (req,resp)=>{
    try
    {
        const entitiesList = await SubService.find().populate('serviceid', 'name');
        if( entitiesList.length > 0 )
        {
            resp.send( {message: "Sub Services List.",entitiesList} );
        }
        else
        {
            resp.send( {message: "No Sub Services found.",entitiesList} );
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
        const newEntity = new SubService( req.body );
        const entityCreated = await newEntity.save();
        if( entityCreated._id )
        {
            resp.send( {message: "Sub Service created successfully.",entityCreated} );
        }
        else
        {
            resp.send( {message: "Sub Service document could not be created properly."} );
        }
    }
    catch(err)
    {
        resp.send( {message: "Error saving sub-service.",cause: err.message} );
    }

});

subservicesRouter.route("/subservice/:entityid")

.get(async (req,resp)=>{
    try
    {
        const { entityid } = req.params;
        const entityFetched = await SubService.findOne( {"_id":entityid} );
        if( ! entityFetched )
        {
            resp.send( {message: "Sub Service not found.",entityNotFound: true} );
        }
        else
        {
            resp.send( {message: "Sub Service fetch successful.",entityFetched} );
        }
    }
    catch(err)
    {
        resp.send( {message: "Error fetching service.",cause: err.message} );
    }
})

.put(async (req,resp)=>{
    try
    {
        const { entityid } = req.params;
        const putResult = await SubService.updateOne( {"_id":entityid},{$set:req.body} );
        if( putResult.modifiedCount > 0 )
        {
            resp.send( {message:"Sub Service updated successfully."} );
        }
        else
        {
            if( putResult.matchedCount > 0 )
            {
                resp.send( {message: "No Changes, sub service not updated", putResult, "updated": false} )
            }
            else
            {
                resp.send( {message: "Sub Service not found: Not Updated.", putResult} )
            }
        }
    }
    catch(err)
    {
        resp.send( {message: "Error updating service.",cause: err.message} );
    }
})

.delete( async (req,resp)=>{
    try
    {
        const { entityid } = req.params;
        const delResult = await SubService.deleteOne( {"_id": entityid} );
        if( delResult.deletedCount > 0 )
        {
            resp.send( {message: "Deleted service Successfully.",deletedSuccess: true} );
        }
    }
    catch
    {
        resp.send( {message: "Error deleting service.",cause: err.message} );
    }
});

subservicesRouter.route("/subservice/:subserviceid/with")
.get( async (req,resp)=>{
    try
    {
        const { subserviceid } = req.params;
        const entityFetched = await SubService.findOne( {"_id":subserviceid} ).select('name description').lean();
        if( ! entityFetched )
        {
            resp.send( {message: "Sub Service not found.",entityNotFound: true} );
        }
        else
        {
            const entitiesList = await ServiceProvider.find( {"subserviceid":subserviceid} ).lean();
            resp.send( {message: "Sub Service fetch successful.",entityFetched,entitiesList} );
        }
    }
    catch(err)
    {
        resp.send( {message: "Error fetching service.",cause: err.message} );
    }
});

export default subservicesRouter;
