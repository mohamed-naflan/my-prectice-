// import StudentInfo from "./components/StudentInfo.jsx";
// function App(){
//     retutn (
//         <>
//         <StudentInfo
//         name="Raja"
//         age={22}
//         course="SE"
//         />
        
//         <StudentInfo
//         name="Kumar"
//         age={20}
//         course="IT"
//         />
//         </>

//     );
// }

// export default StudentInfo;














// import { useState } from "react";
// function App (){
//     const[isLoggedIn,setIsLoggedIn]=useState(false);

//     return (
//         <>
//         {
//             isLoggedIn? (
//                 <h1>wellcome to dash</h1>

//             ) :
//             (<h1>Please login</h1>)
//         }
//         <button onClick={()=>setIsLoggedIn (v=>!v)}> {isLoggedIn? "Logout": "Login"} </button>
//        </>
    
//  );

// }

//  export default App;




// //list rendering

// function App() {
//     const students=[
//         {id:1,name:"Raja"},
//         {id:2,name:"kuruvi"},
//         {id:3,name:"Raslan"},
//         {id:4,name:"mohamed"}
//     ];


//     return (
//         <>
//         <h1>Student list</h1>
//         {students.map( student => (<p key={student.id}>{student.name}</p>))}
//         </>
//     );
// }

// export default App;




// //controlled compnent

// import { useState } from "react";

// function App(){
//      const [name,setName]=useState("");
//      function handlesubmit(event){
//         event.preventDefault ();
//         alert(`student name:${name}`);

//      }
//      return(
//         <form onSubmit={handlesubmit}>
//             <label>student Name</label>
//             <input type="text"
//             value={name}
//             onChange={event=>setName(event.target.value)}
//             required/>
              
//               <button type="submit">
//                 Submit
//               </button>
//           </form>
        

//      );
// }

//  export default App;






//react router

import { Routes,Route,Link } from "react-router";
import Students from "./pages/students.jsx";
import Login from "./pages/login.jsx";
import Navbar from "./components/Navbar";
import Home from "./components/Home.jsx";


const API_URL=import.meta.env.VITE_API_URL;

<Route path="/" element={<Home />} />

function Student(){
    return<h1>Student Page</h1>;
}


 

 function About(){
    return<h1>About Page</h1>;
}


function Course(){
    return<h1>Course Page</h1>;
}



function App(){
    return(
      <>  
      <Navbar />
      <nav className="nav-links">

        <Link to ="/">Home</Link>
        
        <Link to ="/students">Students</Link>
        
        <Link to ="/About">About</Link>
       
        <Link to ="/course">Course</Link>
       
        <Link to ="/login">Login</Link>
      </nav>
{/* 
     <p>Backend API:{API_URL}</p> */}

      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/students" element={<Students/>}/>
        <Route path="/about" element={<about/>}/> 
        <Route path="/course" element={<course/>}/>
        <Route path="/login" element={<Login/>}/>
        </Routes>
      </>

    );
}

export default App;




//mini projecct
// import Students from "./pages/students.jsx";

// function App() {
//   return (
//     <Students />
//   );
// }

// export default App;                                                                                       