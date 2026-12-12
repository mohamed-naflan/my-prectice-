import  express from "express";
import pool from "../config/db.js";

const router = express.Router();

router.get("/", async (req, res) => {
    const result = await pool.query
    ("SELECT * FROM project_students ORDER BY student_id");


    res.status(200).json(result.rows);
});


router.post("/", async (req, res) => {

    const {student_name,email,age,course_id}= req.body;

const result = await pool.query (`INSERT INTO project_students (student_name,email,age,course_id) VALUES ($1,$2,$3,$4) RETURNING *`,[student_name,email,age,course_id]);

  res.status(201).json({
    message: "Student added successfully",
    student: result.rows[0]
  });

    });



export default router;