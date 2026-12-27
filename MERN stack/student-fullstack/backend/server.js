import express from "express";
import cors from "cors";
import pool from "./config/db.js";
import studentRoutes from "./routes/studentRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import errorhandler from "./middleware/errorhandler.js";
import authRoutes from "./routes/authRoutes.js"

const app = express();

//CORS configer
 app.use(cors ({
    orgin:process.env.FRONTEND_URL ||
    "http://localhost:5173"
 }));
  

app.use(express.json());
app.use(errorhandler);

app.use("/api/course", courseRoutes);

app.use("/api/students", studentRoutes);


app.get("/",(req,res)=>{
    res.send("student managment api");
});

app.post("/api/students", (req, res) => {
    res.send("Student added successfully");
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



 app.use((req,res)=>{
     res.status(404).json({message:"API endpoint not found"});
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









