const validatestudent =(req,res,next)=>
{
    if(
        !req.body || 
        typeof req.body!=="object" ||
        Array.isArray(req.body))
    {
        return res.status(400).json({
            message:"Invalid request body"
        });
    }

    const {student_name,age,email,course_id}= req.body;

    
    // Validate student_name
      if(typeof student_name!=="string" ||  
        student_name.trim()==="" ||
        student_name.trim().length<3)

    {
        return res.status(400).json({
            message:"Student name must be a non-empty string"
        }); 
    }


     // Validate age
     if(!Number.isInteger(age) ||
        age<=16||
         age>=30
        )

        {
            return res.status(400).json({
                message:"Age must be a positive integer between 16 and 30"
            });
        }

        // Validate email
        if (typeof email!=="string" ||
            email.trim().length>150 
            )

            {
                return res.status(400).json({
                    message:"Email must be a non-empty string with a maximum length of 150 characters"
                });
            }

             // Validate course_id
             if(!Number.isInteger(course_id) ||
                course_id<1
        )
        {
            return res.status(400).json({
                message:"Course ID is Invalid"
            });
        }

        //normalize validate data
        req.body={
            student_name:student_name.trim(),
            age:age,
            email:email.trim(),
            course_id:course_id
        };

        next();

};


export default validatestudent; 