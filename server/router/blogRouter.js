
import express from 'express';
import Blog from '../model/blogModel.js';
import multer from 'multer';

const blogRouter = express.Router();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './public/uploads/blog-images')
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, uniqueSuffix + "-" + file.originalname)
  }
});
const upload = multer({ storage: storage });

blogRouter.route("/blog")

.get(async (req,resp)=>{
    try
    {
        const entitiesList = await Blog.find();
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

.post( upload.single('blogimage'),async (req, resp) => {
    try
    {
        const { title, content } = req.body;

        if( ! req.file )
        {
            return resp.send({ message: "Please upload an image." });
        }
        const { path, filename } = req.file;

        const newEntity = new Blog({ title, content, path, filename });        
        const entityCreated = await newEntity.save();

        if( entityCreated._id )
        {
            resp.send( {message: "Blog created successfully.",entityCreated} );
        }
        else
        {
            resp.send( {message: "Blog document could not be created properly."} );
        }
    }
    catch(err)
    {
        resp.send( {message: "Error saving blog.",cause: err.message} );
    }

});

blogRouter.route("/blog/:entityid")

.get(async (req,resp)=>{
    try
    {
        const { entityid } = req.params;
        const entityFetched = await Blog.findOne( {"_id":entityid} );
        if( ! entityFetched )
        {
            resp.send( {message: "Blog not found.",entityNotFound: true} );
        }
        else
        {
            resp.send( {message: "Blog fetch successful.",entityFetched} );
        }
    }
    catch(err)
    {
        resp.send( {message: "Error fetching blog.",cause: err.message} );
    }
})

.put(async (req,resp)=>{
    try
    {
        const { entityid } = req.params;
        const putResult = await Blog.updateOne( {"_id":entityid},{$set:req.body} );
        if( putResult.modifiedCount > 0 )
        {
            resp.send( {message:"Blog updated successfully."} );
        }
        else
        {
            if( putResult.matchedCount > 0 )
            {
                resp.send( {message: "No Changes, blog not updated", putResult, "updated": false} )
            }
            else
            {
                resp.send( {message: "Blog not found: Not Updated.", putResult} )
            }
        }
    }
    catch(err)
    {
        resp.send( {message: "Error updating blog.",cause: err.message} );
    }
})

.delete( async (req,resp)=>{
    try
    {
        const { entityid } = req.params;
        const delResult = await Blog.deleteOne( {"_id": entityid} );
        if( delResult.deletedCount > 0 )
        {
            resp.send( {message: "Deleted blog Successfully.",deletedSuccess: true} );
        }
    }
    catch
    {
        resp.send( {message: "Error deleting blog.",cause: err.message} );
    }
});

export default blogRouter;
