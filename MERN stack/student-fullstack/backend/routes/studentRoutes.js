import  express from "express";
import pool from "../config/db.js";
import validatestudent from "../middleware/validatestudent.js";


const router = express.Router();

router.get("/", async (req, res) => {
  const {search=" "}= req.query
  const result= await pool.query
  (`SELECT * FROM project_students WHERE student_name ILIKE $1
    ORDER BY student_id`,[`%${search}%`]);

    res.status(200).json(result.rows);
  
});


//Post student
router.post("/", validatestudent, async (req, res) => {

    const {student_name,email,age,course_id}= req.body;

const result = await pool.query (`INSERT INTO project_students (student_name,email,age,course_id) VALUES ($1,$2,$3,$4) RETURNING *`,[student_name,email,age,course_id]);

  res.status(201).json({
    message: "Student added successfully",
    student: result.rows[0]
  });

    });



    //UPDATE STUDENT
    router.put("/:id", validatestudent, async (req, res) => {
      const {id} = req.params;
      const {student_name,email,age,course_id} = req.body;


        const result = await pool.query(
          `UPDATE project_students SET student_name=$1,
          email=$2,
          age=$3,
          course_id=$4
          WHERE student_id=$5
          Returning *`,
          [student_name,email,age,course_id,id]

        );
        if (result.rowCount === 0) {
          return res.status(404).json({ message: "Student not found" });
         }
         res.status(200).json({
          message: "Student updated successfully",student: result.rows[0] });
       

    });

  
  //DELETE STUDENT

   router.delete("/:id", validatestudent, async (req, res) => {
    const {id} =req.params;

    const result= await pool.query(`DELETE FROM project_students
       WHERE student_id=$1 `,[id]);
       
  if (result.rowCount === 0) {
    return res.status(404).json({message:"student not found"});
  };


    

  res.status(200).json({message:"student deleted successfully"});
   });

export default router;