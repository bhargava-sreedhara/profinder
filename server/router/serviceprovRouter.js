
import express from 'express';
import ServiceProvider from '../model/serviceproviderModel.js'

const serviceProviderRouter = express.Router();

serviceProviderRouter.route("/serviceproviders/dropdown/:serviceid/:subserviceid")

.get(async (req,resp)=>{
    try
    {
        const { serviceid,subserviceid } = req.params;
        const entitiesList = await ServiceProvider.find({"serviceid": serviceid,"subserviceid": subserviceid}).select('_id name').lean();
        if( entitiesList.length > 0 )
        {
            resp.send( {message: "Matching Service Providers.",entitiesList} );
        }
        else
        {
            resp.send( {message: "No matching Service Providers found.",entitiesList} );
        }
    }
    catch(err)
    {
        throw err;
    }
});

serviceProviderRouter.route("/service-provier")

.get(async (req,resp)=>{
    try
    {
        const entitiesList = await ServiceProvider.find();
        if( entitiesList.length > 0 )
        {
            resp.send( {message: "Service Providers List.",entitiesList} );
        }
        else
        {
            resp.send( {message: "No Service Providers found.",entitiesList} );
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
        const newEntity = new ServiceProvider( req.body );
        const entityCreated = await newEntity.save();
        if( entityCreated._id )
        {
            resp.send( {message: "Service provider created successfully.",entityCreated} );
        }
        else
        {
            resp.send( {message: "Service provider document could not be created properly."} );
        }
    }
    catch(err)
    {
        resp.send( {message: "Error saving service-provider.",cause: err.message} );
    }

});

serviceProviderRouter.route("/service-provier/:entityid")

.get(async (req,resp)=>{
    try
    {
        const { entityid } = req.params;
        const entityFetched = await ServiceProvider.findOne( {"_id":entityid} );
        if( ! entityFetched )
        {
            resp.send( {message: "Service Provider not found.",entityNotFound: true} );
        }
        else
        {
            resp.send( {message: "Service Provider fetch successful.",entityFetched} );
        }
    }
    catch(err)
    {
        resp.send( {message: "Error fetching service provider.",cause: err.message} );
    }
})

.put(async (req,resp)=>{
    try
    {
        const { entityid } = req.params;
        const putResult = await ServiceProvider.updateOne( {"_id":entityid},{$set:req.body} );
        if( putResult.modifiedCount > 0 )
        {
            resp.send( {message:"Service Provider updated successfully."} );
        }
        else
        {
            if( putResult.matchedCount > 0 )
            {
                resp.send( {message: "No Changes, service provider not updated", putResult, "updated": false} )
            }
            else
            {
                resp.send( {message: "Service Provider not found: Not Updated.", putResult} )
            }
        }
    }
    catch(err)
    {
        resp.send( {message: "Error updating service provider.",cause: err.message} );
    }
})

.delete( async (req,resp)=>{
    try
    {
        const { entityid } = req.params;
        const delResult = await ServiceProvider.deleteOne( {"_id": entityid} );
        if( delResult.deletedCount > 0 )
        {
            resp.send( {message: "Deleted service provider Successfully.",deletedSuccess: true} );
        }
    }
    catch
    {
        resp.send( {message: "Error deleting service provider.",cause: err.message} );
    }
});

export default serviceProviderRouter;
