const errorhandler = (error, req, res, next) => {
    console.error(error.message);

    if (res.headersSent) {    
        return next(error);

    }

      //invalide JSON request
      if (error.type==="entity.parse.failed") {
        return res.status(400).json({ message: "Invalid JSON request" });
       }


       //unique constraint validation 
       if (error.code==="23505") {
        return res.status(409).json({message:"A record with this value already exists."})
     } 

       //foreign key validation
         if (error.code==="23503") {
            return res.status(400).json({message:"Foreign key constraint violation."});
      }


      //unexpected  server error
       return res.status(500).json({ message: "Internal Server Error" });
};

  export default errorhandler;

