import express from "express";
import pool from "./config/db.js";


const app = express();

app.use(express.json());


app.get("/",(req,res)=>{
    res.send("student managment api");
});


app.get("/api/course",async(req,res)=>{
    try{

        const result = await pool.query("SELECT * FROM project_course");

        res.status(200).json(result.rows);

    }

    catch(error){
        console.log(error.message);
         
        res.status(500).json({error: " Server Error"});
    }
});


const PORT = process.env.PORT || 3000;


app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);






app.get("/api/students", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM project_students"
        );

        res.status(200).json(result.rows);

    } catch (error) {
        console.log(error.message);
        res.status(500).json({ error: "Server Error" });
    }
});




});









