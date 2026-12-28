
import express from 'express';
import Service from '../model/serviceModel.js';
import SubService from '../model/subServiceModel.js';
 
const servicesRouter = express.Router();

servicesRouter.route("/services/dropdown")

.get(async (req,resp)=>{
    try
    {
        const entitiesList = await Service.aggregate([
                    {
                        $project: {
                        _id: 0,
                        value: "$_id",
                        label: "$name"
                        }
                    }
                    ]);
        if( entitiesList.length > 0 )
        {
            resp.send( {message: "Services List.",entitiesList} );
        }
        else
        {
            resp.send( {message: "No Services found.",entitiesList} );
        }
    }
    catch(err)
    {
        throw err;
    }
});

servicesRouter.route("/service")

.get(async (req,resp)=>{
    try
    {
        const entitiesList = await Service.find();
        if( entitiesList.length > 0 )
        {
            resp.send( {message: "Services List.",entitiesList} );
        }
        else
        {
            resp.send( {message: "No Services found.",entitiesList} );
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
        const newEntity = new Service( req.body );
        const entityCreated = await newEntity.save();
        if( entityCreated._id )
        {
            resp.send( {message: "Service created successfully.",entityCreated} );
        }
        else
        {
            resp.send( {message: "Service document could not be created properly."} );
        }
    }
    catch(err)
    {
        resp.send( {message: "Error saving service.",cause: err.message} );
    }

});

servicesRouter.route("/service/:serviceid")

.get(async (req,resp)=>{
    try
    {
        const { serviceid } = req.params;
        const entityFetched = await Service.findOne( {"_id":serviceid} );
        if( ! entityFetched )
        {
            resp.send( {message: "Service not found.",entityNotFound: true} );
        }
        else
        {
            resp.send( {message: "Service fetch successful.",entityFetched} );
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
        const { serviceid } = req.params;
        const putResult = await Service.updateOne( {"_id":serviceid},{$set:req.body} );
        if( putResult.modifiedCount > 0 )
        {
            resp.send( {message:"Service updated successfully."} );
        }
        else
        {
            if( putResult.matchedCount > 0 )
            {
                resp.send( {message: "No Changes, service not updated", putResult, "updated": false} )
            }
            else
            {
                resp.send( {message: "Service not found: Not Updated.", putResult} )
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
        const { serviceid } = req.params;
        const delResult = await Service.deleteOne( {"_id": serviceid} );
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

servicesRouter.route("/service/:serviceid/with")
.get( async (req,resp)=>{
    try
    {
        const { serviceid } = req.params;
        const entityFetched = await Service.findOne( {"_id":serviceid} ).select('name description').lean();
        if( ! entityFetched )
        {
            resp.send( {message: "Service not found.",entityNotFound: true} );
        }
        else
        {
            const entitiesList = await SubService.find( {"serviceid":serviceid} ).select('_id name').lean();
            resp.send( {message: "Service fetch successful.",entityFetched,entitiesList} );
        }
    }
    catch(err)
    {
        resp.send( {message: "Error fetching service.",cause: err.message} );
    }
});

servicesRouter.route("/services/trending")
.get( async (req,resp)=>{
    try
    {
        const trendingServices = await Service.find({}, 'name')
                .sort({ createdAt: -1 }).limit(5);        
        if( trendingServices.length > 0 )
        {
            resp.send( {message: "Trending Services List.",entitiesList: trendingServices} );
        }
        else
        {
            resp.send( {message: "No Trending Services found.",entitiesList: trendingServices} );
        }
    }
    catch(err)
    {
        resp.send( {message: "Error fetching trending services.",cause: err.message} );
    }
});

export default servicesRouter;
