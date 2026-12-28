
import express from 'express';
import ServiceBooking from '../model/bookingModel.js';

const servBookingRouter = express.Router();

servBookingRouter.route("/service-booking")

.get(async (req,resp)=>{
    try
    {
        const entitiesList = await ServiceBooking.find().select('_id name message').populate('serviceid', 'name').populate('subserviceid', 'name').populate('serviceproviderid', 'businessname').lean();
        if( entitiesList.length > 0 )
        {
            resp.send( {message: "Service-Bookings List.",entitiesList} );
        }
        else
        {
            resp.send( {message: "No Service-Bookings found.",entitiesList} );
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
        const newEntity = new ServiceBooking( req.body );
        const entityCreated = await newEntity.save();
        if( entityCreated._id )
        {
            resp.send( {message: "ServiceBooking created successfully.",entityCreated} );
        }
        else
        {
            resp.send( {message: "ServiceBooking document could not be created properly."} );
        }
    }
    catch(err)
    {
        resp.send( {message: "Error saving service-booking.",cause: err.message} );
    }

});

servBookingRouter.route("/service-booking/:entityid")

.get(async (req,resp)=>{
    try
    {
        const { entityid } = req.params;
        const entityFetched = await ServiceBooking.findOne( {"_id":entityid} );
        if( ! entityFetched )
        {
            resp.send( {message: "ServiceBooking not found.",entityNotFound: true} );
        }
        else
        {
            resp.send( {message: "ServiceBooking fetch successful.",entityFetched} );
        }
    }
    catch(err)
    {
        resp.send( {message: "Error fetching service-booking.",cause: err.message} );
    }
})

.put(async (req,resp)=>{
    try
    {
        const { entityid } = req.params;
        const putResult = await ServiceBooking.updateOne( {"_id":entityid},{$set:req.body} );
        if( putResult.modifiedCount > 0 )
        {
            resp.send( {message:"ServiceBooking updated successfully."} );
        }
        else
        {
            if( putResult.matchedCount > 0 )
            {
                resp.send( {message: "No Changes, service-booking not updated", putResult, "updated": false} )
            }
            else
            {
                resp.send( {message: "ServiceBooking not found: Not Updated.", putResult} )
            }
        }
    }
    catch(err)
    {
        resp.send( {message: "Error updating service-booking.",cause: err.message} );
    }
})

.delete( async (req,resp)=>{
    try
    {
        const { entityid } = req.params;
        const delResult = await ServiceBooking.deleteOne( {"_id": entityid} );
        if( delResult.deletedCount > 0 )
        {
            resp.send( {message: "Deleted service-booking Successfully.",deletedSuccess: true} );
        }
    }
    catch
    {
        resp.send( {message: "Error deleting service-booking.",cause: err.message} );
    }
});

export default servBookingRouter;
